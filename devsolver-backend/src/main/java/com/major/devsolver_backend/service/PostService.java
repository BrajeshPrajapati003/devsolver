
package com.major.devsolver_backend.service;

import com.major.devsolver_backend.dto.PostRequest;
import com.major.devsolver_backend.dto.PostResponse;
import com.major.devsolver_backend.entity.Post;
import com.major.devsolver_backend.entity.Tag;
import com.major.devsolver_backend.entity.User;
import com.major.devsolver_backend.entity.enums.VoteType;
import com.major.devsolver_backend.exception.NotFoundException;
import com.major.devsolver_backend.exception.UnauthorizedException;
import com.major.devsolver_backend.repository.PostRepository;
import com.major.devsolver_backend.repository.TagRepository;
import com.major.devsolver_backend.repository.VoteRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.Set;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class PostService {

    private final PostRepository postRepository;
    private final VoteRepository voteRepository;
    private final TagRepository tagRepository;
    private final AiService aiService;

    // Create post
    public PostResponse createPost(PostRequest dto) {

        User user = getAuthenticatedUser();

        Set<String> finalTags = dto.tags();

        // AI tag suggestions are optional
        if (finalTags == null || finalTags.isEmpty()) {
            finalTags = suggestTagsSafely(dto.content());
        }

        Set<Tag> tags = finalTags.stream()
                .map(tagName -> {
                    String normalized = tagName.toLowerCase().trim();

                    return tagRepository.findByName(normalized)
                            .orElseGet(() -> tagRepository.save(
                                    Tag.builder().name(normalized).build()
                            ));
                })
                .collect(Collectors.toSet());

        // Create post without AI summary
        Post post = Post.builder()
                .title(dto.title())
                .content(dto.content())
                .user(user)
                .tags(tags)
                .build();

        // Save post first
        Post savedPost = postRepository.save(post);

        // Generate summary after saving
        String summary = generateSummarySafely(savedPost.getContent());

        if (summary != null && !summary.isBlank()) {
            savedPost.setAiSummary(summary);
            savedPost = postRepository.save(savedPost);
        }

        return mapToPostResponse(savedPost);
    }


    // Update post
    public PostResponse updatePost(Long postId, PostRequest dto) {

        User user = getAuthenticatedUser();

        Post post = postRepository.findById(postId)
                .orElseThrow(() -> new NotFoundException("Post not found!"));

        // Ownership check
        if (!post.getUser().getId().equals(user.getId())) {
            throw new UnauthorizedException("Unauthorized Operation done...");
        }

        // Update fields only if provided
        if (dto.title() != null) {
            post.setTitle(dto.title());
        }

        if (dto.content() != null) {
            post.setContent(dto.content());
        }

        if (dto.tags() != null) {

            Set<Tag> tags = dto.tags().stream()
                    .map(tagName -> {
                        String normalized = tagName.toLowerCase().trim();

                        return tagRepository.findByName(normalized)
                                .orElseGet(() -> tagRepository.save(
                                        Tag.builder().name(normalized).build()
                                ));
                    })
                    .collect(Collectors.toSet());

            post.setTags(tags);
        }

        // Regenerate summary only when content is updated
        if (dto.content() != null) {
            String summary = generateSummarySafely(post.getContent());

            if (summary != null && !summary.isBlank()) {
                post.setAiSummary(summary);
            }
        }

        Post updatedPost = postRepository.save(post);

        return mapToPostResponse(updatedPost);
    }


    // Delete post
    public void deletePost(Long postId) {

        User user = getAuthenticatedUser();

        Post post = postRepository.findById(postId)
                .orElseThrow(() -> new NotFoundException("Post not found!"));

        if (!post.getUser().getId().equals(user.getId())) {
            throw new UnauthorizedException("You're not allowed to delete this post!");
        }

        postRepository.delete(post);
    }


    // Get post by post id
    public PostResponse getPostById(Long postId) {

        Post post = postRepository.findById(postId)
                .orElseThrow(() -> new NotFoundException("Post not found!"));

        return mapToPostResponse(post);
    }


    // Get all posts with pagination
    public Page<PostResponse> getAllPosts(Pageable pageable) {

        return postRepository.findAll(pageable)
                .map(this::mapToPostResponse);
    }


    // Get posts by user id
    public Page<PostResponse> getPostsByUserId(Long userId, Pageable pageable) {

        return postRepository.findByUserId(userId, pageable)
                .map(this::mapToPostResponse);
    }


    // Get posts by tag
    public Page<PostResponse> getPostsByTag(String tag, Pageable pageable) {

        return postRepository.findByTags_Name(tag.toLowerCase(), pageable)
                .map(this::mapToPostResponse);
    }

    // Search posts by keyword and/or tag
        public Page<PostResponse> searchPosts(
                String search,
                String tag,
                Pageable pageable
        ) {
            String normalizedSearch = (search == null || search.isBlank())
                    ? ""
                    : search.trim();

            String normalizedTag = (tag == null || tag.isBlank())
                    ? ""
                    : tag.trim().toLowerCase();

            return postRepository.searchPosts(
                    normalizedSearch,
                    normalizedTag,
                    pageable
            ).map(this::mapToPostResponse);
        }


            // Map Post entity to PostResponse
            private PostResponse mapToPostResponse(Post post) {

                Long upvotes = voteRepository.countByPostIdAndType(
                        post.getId(), VoteType.UPVOTE
                );

                Long downvotes = voteRepository.countByPostIdAndType(
                        post.getId(), VoteType.DOWNVOTE
                );

        Set<String> tagNames = post.getTags() == null
                ? Set.of()
                : post.getTags().stream()
                        .map(Tag::getName)
                        .collect(Collectors.toSet());

        return PostResponse.builder()
                .id(post.getId())
                .title(post.getTitle())
                .content(post.getContent())
                .author(post.getUser().getUsername())
                .upvotes(upvotes)
                .downvotes(downvotes)
                .tags(tagNames)
                .aiSummary(post.getAiSummary())
                .build();
    }


    // Safely generate AI summary
    private String generateSummarySafely(String content) {

        try {
            return aiService.generatePostSummary(content);

        } catch (Exception e) {
            log.warn(
                    "AI summary generation failed. Continuing without summary.",
                    e
            );

            return null;
        }
    }


    // Safely suggest AI tags
    private Set<String> suggestTagsSafely(String content) {

        try {
            Set<String> suggestedTags = aiService.suggestTags(content).getTags();

            return suggestedTags == null ? Set.of() : suggestedTags;

        } catch (Exception e) {
            log.warn(
                    "AI tag suggestion failed. Continuing without AI-generated tags.",
                    e
            );

            return Set.of();
        }
    }


    // Get authenticated user
    private User getAuthenticatedUser() {

        Authentication auth = SecurityContextHolder.getContext().getAuthentication();

        if (auth == null || !auth.isAuthenticated()
                || auth.getPrincipal().equals("anonymousUser")) {
            throw new RuntimeException("User not authenticated");
        }

        return (User) auth.getPrincipal();
    }
}
