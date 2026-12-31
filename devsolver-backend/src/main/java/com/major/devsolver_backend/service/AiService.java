
package com.major.devsolver_backend.service;

import com.major.devsolver_backend.dto.AiTagResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.stereotype.Service;

import java.util.LinkedHashSet;
import java.util.Set;
import java.util.regex.Pattern;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AiService {

    private final ChatClient.Builder chatClientBuilder;

    /**
     * AI TAG Suggestions
     */
    public AiTagResponse suggestTags(String content) {

        String prompt = """
                Analyze the following developer post content.

                Return 3 to 5 short technical tags.

                STRICT OUTPUT RULES:
                - Return ONLY the tags.
                - Separate tags using commas.
                - Use lowercase only.
                - No explanations or introductory text.
                - No numbering or bullet points.
                - No hashtags.

                Example output:
                java, spring boot, jwt, authentication

                Developer post:
                """ + content;

        String response = chatClientBuilder.build()
                .prompt()
                .user(prompt)
                .call()
                .content();

        Set<String> tags = cleanTags(response);

        return AiTagResponse.builder()
                .tags(tags)
                .build();
    }

    /**
     * Clean and normalize AI-generated tags.
     */
    private Set<String> cleanTags(String response) {

        if (response == null || response.isBlank()) {
            return Set.of();
        }

        // Remove introductory text if the AI adds it.
        response = response.replaceFirst(
                "(?i)^\\s*(?:here\\s+are\\s+)?(?:\\d+\\s*-\\s*\\d+\\s+)?(?:short\\s+)?technical\\s+tags?\\s*:\\s*",
                ""
);

        return Pattern.compile("[,;\\n]+")
                .splitAsStream(response)
                .map(String::trim)
                .map(tag -> tag.replaceFirst("^[\\-*#\\d.\\s]+", ""))
                .map(tag -> tag.replaceAll("[\"'`]", ""))
                .map(String::trim)
                .map(String::toLowerCase)
                .filter(tag -> !tag.isBlank())
                .filter(tag -> tag.length() <= 40)
                .collect(Collectors.collectingAndThen(
                        Collectors.toCollection(LinkedHashSet::new),
                        tags -> tags.stream()
                                .limit(5)
                                .collect(Collectors.toCollection(LinkedHashSet::new))
                ));
    }

    /**
     * AI Summary
     */
    public String generatePostSummary(String content) {

        String prompt = """
                Summarize the following developer post in 1-2 concise sentences.

                Rules:
                - Keep it technical
                - Keep it short
                - No markdown
                - No bullet points

                Content:
                """ + content;

        return chatClientBuilder.build()
                .prompt()
                .user(prompt)
                .call()
                .content();
    }
}
