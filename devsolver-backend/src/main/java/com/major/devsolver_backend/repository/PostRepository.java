
package com.major.devsolver_backend.repository;

import com.major.devsolver_backend.entity.Post;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface PostRepository extends JpaRepository<Post, Long> {

    Page<Post> findByUserId(Long userId, Pageable pageable);

    Page<Post> findByTags_Name(String name, Pageable pageable);

    @Query("""
            SELECT DISTINCT p FROM Post p
            LEFT JOIN p.tags t
            WHERE
                ( :search = '' OR
                    LOWER(p.title) LIKE LOWER(CONCAT('%', :search, '%')) OR
                    LOWER(p.content) LIKE LOWER(CONCAT('%', :search, '%')))
            AND
                ( :tag = '' OR LOWER(t.name) = LOWER(:tag))
            """)
    Page<Post> searchPosts(
            @Param("search") String search,
            @Param("tag") String tag,
            Pageable pageable
    );
}
