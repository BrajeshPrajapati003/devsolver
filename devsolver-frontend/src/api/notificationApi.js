
import api from "./axios";

// Get notifications (paginated)
export const getNotifications = (params = {}) =>
  api.get("/notifications", { params });

// Get unread notification count
export const getUnreadCount = () =>
  api.get("/notifications/unread-count");

// Mark notification as read
export const markNotificationAsRead = (notificationId) =>
  api.patch(`/notifications/${notificationId}/read`);

// Delete notification
export const deleteNotification = (notificationId) =>
  api.delete(`/notifications/${notificationId}`);
