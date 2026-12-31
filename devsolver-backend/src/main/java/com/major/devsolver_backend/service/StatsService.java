
package com.major.devsolver_backend.service;

import com.major.devsolver_backend.repository.CommentRepository;
import com.major.devsolver_backend.repository.PostRepository;
import com.major.devsolver_backend.repository.TagRepository;
import com.major.devsolver_backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.Map;

@Service
@RequiredArgsConstructor
public class StatsService {

    private final PostRepository postRepository;
    private final CommentRepository commentRepository;
    private final UserRepository userRepository;
    private final TagRepository tagRepository;

    public Map<String, Long> getStats() {
        return Map.of(
                "posts", postRepository.count(),
                "comments", commentRepository.count(),
                "users", userRepository.count(),
                "tags", tagRepository.count()
        );
    }
}
