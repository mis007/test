import React, { useState, useEffect } from 'react';
import { notificationManager, Notification } from './UIComponents';

const NotificationContainer: React.FC = () => {
  const [notifications, setNotifications] = useState<Array<{
    id: string;
    type: 'success' | 'error' | 'warning' | 'info';
    title: string;
    message: string;
  }>>([]);

  useEffect(() => {
    const unsubscribe = notificationManager.subscribe((newNotifications) => {
      setNotifications(newNotifications);
    });

    return () => {
      unsubscribe();
    };
  }, []);

  const handleNotificationClose = (id: string) => {
    notificationManager.remove(id);
  };

  return (
    <div className="fixed top-4 right-4 z-50 space-y-2">
      {notifications.map(notification => (
        <Notification
          key={notification.id}
          id={notification.id}
          type={notification.type}
          title={notification.title}
          message={notification.message}
          onClose={() => handleNotificationClose(notification.id)}
        />
      ))}
    </div>
  );
};

export default NotificationContainer;