
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  getNotifications,
  getUnreadCount,
  markNotificationAsRead,
  deleteNotification
} from "../../../api/notificationApi";
import "./NotificationBell.css";

const NotificationBell = () => {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // Fetch unread count
  const fetchUnreadCount = async () => {
    try {
      const response = await getUnreadCount();
      setUnreadCount(response.data);
    } catch (error) {
      console.error("Failed to fetch unread count:", error);
    }
  };

  // Fetch notifications
  const fetchNotifications = async () => {
    try {
      setLoading(true);
      const response = await getNotifications({ page: 0, size: 10 });
      setNotifications(response.data.content);
    } catch (error) {
      console.error("Failed to fetch notifications:", error);
    } finally {
      setLoading(false);
    }
  };

    useEffect(() => {
    let isMounted = true;

    getUnreadCount()
      .then((response) => {
        if (isMounted) {
          setUnreadCount(response.data);
        }
      })
      .catch((error) => {
        console.error("Failed to fetch unread count:", error);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  // Toggle notification dropdown
  const handleToggle = async () => {
    const shouldOpen = !isOpen;
    setIsOpen(shouldOpen);

    if (shouldOpen) {
      await fetchNotifications();
    }
  };

  // Mark notification as read
  const handleMarkAsRead = async (notificationId) => {
    try {
      await markNotificationAsRead(notificationId);

      setNotifications((prev) =>
        prev.map((notification) =>
          notification.id === notificationId
            ? { ...notification, read: true }
            : notification
        )
      );

      await fetchUnreadCount();
    } catch (error) {
      console.error("Failed to mark notification as read:", error);
    }
  };

  // Delete notification
  const handleDelete = async (notificationId) => {
    try {
      await deleteNotification(notificationId);

      setNotifications((prev) =>
        prev.filter((notification) => notification.id !== notificationId)
      );

      await fetchUnreadCount();
    } catch (error) {
      console.error("Failed to delete notification:", error);
    }
  };

  // Open related blog
  const handleNotificationClick = async (notification) => {
    if (!notification.read) {
      await handleMarkAsRead(notification.id);
    }

    setIsOpen(false);
    navigate(`/blogs/${notification.postId}`);
  };

  return (
    <div className="notification-container">
      <button
        className="notification-bell"
        onClick={handleToggle}
        aria-label="Notifications"
      >
        🔔

        {unreadCount > 0 && (
          <span className="notification-badge">
            {unreadCount > 99 ? "99+" : unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="notification-dropdown">
          <div className="notification-header">
            <h3>Notifications</h3>
            <span>{unreadCount} unread</span>
          </div>

          {loading ? (
            <p className="notification-message">Loading...</p>
          ) : notifications.length === 0 ? (
            <p className="notification-message">
              No notifications yet.
            </p>
          ) : (
            <div className="notification-list">
              {notifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`notification-item ${
                    notification.read ? "read" : "unread"
                  }`}
                >
                  <button
                    className="notification-content"
                    onClick={() => handleNotificationClick(notification)}
                  >
                    <p>{notification.message}</p>
                    <small>
                      {new Date(notification.createdAt).toLocaleString()}
                    </small>
                  </button>

                  <div className="notification-actions">
                    {!notification.read && (
                      <button
                        onClick={() =>
                          handleMarkAsRead(notification.id)
                        }
                      >
                        Mark read
                      </button>
                    )}

                    <button
                      onClick={() => handleDelete(notification.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default NotificationBell;
