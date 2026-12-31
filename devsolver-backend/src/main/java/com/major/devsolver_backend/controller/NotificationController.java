
package com.major.devsolver_backend.controller;

import com.major.devsolver_backend.dto.NotificationResponse;
import com.major.devsolver_backend.entity.Notification;
import com.major.devsolver_backend.entity.User;
import com.major.devsolver_backend.service.NotificationService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/notifications")
@RequiredArgsConstructor
public class NotificationController {

    private final NotificationService notificationService;

    // Get my notifications
    @GetMapping
    public ResponseEntity<Page<NotificationResponse>> getMyNotifications(
            @PageableDefault(size = 10, sort = "createdAt",
                    direction = Sort.Direction.DESC) Pageable pageable
    ) {
        User user = getAuthenticatedUser();

        Page<NotificationResponse> notifications =
                notificationService.getMyNotifications(user.getId(), pageable)
                        .map(this::mapToResponse);

        return ResponseEntity.ok(notifications);
    }

    // Get unread notification count
    @GetMapping("/unread-count")
    public ResponseEntity<Long> getUnreadCount() {
        User user = getAuthenticatedUser();

        return ResponseEntity.ok(
                notificationService.getUnreadCount(user.getId())
        );
    }

    // Mark notification as read
    @PatchMapping("/{notificationId}/read")
    public ResponseEntity<String> markAsRead(
            @PathVariable Long notificationId
    ) {
        User user = getAuthenticatedUser();

        notificationService.markAsRead(notificationId, user.getId());

        return ResponseEntity.ok("Notification marked as read!");
    }

    // Delete notification
    @DeleteMapping("/{notificationId}")
    public ResponseEntity<String> deleteNotification(
            @PathVariable Long notificationId
    ) {
        User user = getAuthenticatedUser();

        notificationService.deleteNotification(notificationId, user.getId());

        return ResponseEntity.ok("Notification deleted!");
    }

    private NotificationResponse mapToResponse(Notification notification) {
        return NotificationResponse.builder()
                .id(notification.getId())
                .message(notification.getMessage())
                .type(notification.getType())
                .read(notification.isRead())
                .postId(notification.getPost().getId())
                .actorUsername(notification.getActor().getUsername())
                .createdAt(notification.getCreatedAt())
                .build();
    }

    private User getAuthenticatedUser() {
        Authentication auth =
                SecurityContextHolder.getContext().getAuthentication();

        if (auth == null || auth.getPrincipal().equals("anonymousUser")) {
            throw new RuntimeException("User not authenticated");
        }

        return (User) auth.getPrincipal();
    }
}
