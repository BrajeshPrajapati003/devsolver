
package com.major.devsolver_backend.service;

import com.major.devsolver_backend.entity.Tag;
import com.major.devsolver_backend.repository.TagRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class TagService {

    private final TagRepository tagRepository;

    public List<String> getAllTags() {
        return tagRepository.findAll()
                .stream()
                .map(Tag::getName)
                .sorted(String.CASE_INSENSITIVE_ORDER)
                .toList();
    }
}
