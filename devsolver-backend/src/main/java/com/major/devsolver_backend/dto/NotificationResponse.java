
package com.major.devsolver_backend.dto;

import com.major.devsolver_backend.entity.enums.NotificationType;
import lombok.Builder;
import lombok.Data;

import java.time.Instant;

@Data
@Builder
public class NotificationResponse {

    private Long id;
    private String message;
    private NotificationType type;
    private boolean read;
    private Long postId;
    private String actorUsername;
    private Instant createdAt;
}
