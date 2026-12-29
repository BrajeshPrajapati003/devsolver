
package com.major.devsolver_backend.service;

import com.major.devsolver_backend.entity.Notification;
import com.major.devsolver_backend.entity.Post;
import com.major.devsolver_backend.entity.User;
import com.major.devsolver_backend.entity.enums.NotificationType;
import com.major.devsolver_backend.repository.NotificationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class NotificationService {

    private final NotificationRepository notificationRepository;

    // Create a notification
    public void createNotification(
            User recipient,
            User actor,
            Post post,
            NotificationType type
    ) {
        // Don't notify users about their own actions
        if (recipient.getId().equals(actor.getId())) {
            return;
        }

        String message = switch (type) {
            case COMMENT -> actor.getUsername() + " commented on your blog.";
            case UPVOTE -> actor.getUsername() + " upvoted your blog.";
            case DOWNVOTE -> actor.getUsername() + " downvoted your blog.";
        };

        Notification notification = Notification.builder()
                .recipient(recipient)
                .actor(actor)
                .post(post)
                .type(type)
                .message(message)
                .build();

        notificationRepository.save(notification);
    }

    // Get logged-in user's notifications
    public Page<Notification> getMyNotifications(
            Long userId,
            Pageable pageable
    ) {
        return notificationRepository
                .findByRecipientIdOrderByCreatedAtDesc(userId, pageable);
    }

    // Get unread notification count
    public long getUnreadCount(Long userId) {
        return notificationRepository.countByRecipientIdAndReadFalse(userId);
    }

    // Mark notification as read
    public void markAsRead(Long notificationId, Long userId) {
        Notification notification = notificationRepository
                .findByIdAndRecipientId(notificationId, userId)
                .orElseThrow(() ->
                        new RuntimeException("Notification not found!")
                );

        notification.setRead(true);
        notificationRepository.save(notification);
    }

    // Delete notification
    public void deleteNotification(Long notificationId, Long userId) {
        Notification notification = notificationRepository
                .findByIdAndRecipientId(notificationId, userId)
                .orElseThrow(() ->
                        new RuntimeException("Notification not found!")
                );

        notificationRepository.delete(notification);
    }
}
