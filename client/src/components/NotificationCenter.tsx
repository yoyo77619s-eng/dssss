import React, { useState, useCallback, useEffect } from 'react';
import { useRealtimeNotifications, NotificationPayload } from '@/hooks/useRealtimeNotifications';
import { X, Bell, AlertCircle, CheckCircle, Users } from 'lucide-react';

interface NotificationItem extends NotificationPayload {
  displayId: string;
}

/**
 * مركز الإشعارات المتقدم
 * يعرض الإشعارات اللحظية مع تأثيرات بصرية وصوتية
 */
export function NotificationCenter() {
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [isVisible, setIsVisible] = useState(true);

  const handleNotification = useCallback((notification: NotificationPayload) => {
    const displayId = `${notification.id}_${Date.now()}_${Math.random()}`;
    const newNotification: NotificationItem = {
      ...notification,
      displayId,
    };

    setNotifications((prev) => {
      // تجنب الإشعارات المكررة
      const filtered = prev.filter(n => n.id !== notification.id);
      return [newNotification, ...filtered].slice(0, 10);
    });

    // إزالة الإشعار تلقائياً بعد 8 ثوانٍ
    const timeout = setTimeout(() => {
      setNotifications((prev) =>
        prev.filter((n) => n.displayId !== displayId)
      );
    }, 8000);

    return () => clearTimeout(timeout);
  }, []);

  const { createNotification } = useRealtimeNotifications(handleNotification, {
    checkInterval: 15000,
    enableSound: true,
  });

  const removeNotification = (displayId: string) => {
    setNotifications((prev) =>
      prev.filter((n) => n.displayId !== displayId)
    );
  };

  const getNotificationIcon = (type: NotificationPayload['type']) => {
    switch (type) {
      case 'report_submitted':
        return <CheckCircle className="w-5 h-5 text-green-400" />;
      case 'technical_issue':
        return <AlertCircle className="w-5 h-5 text-red-400" />;
      case 'achievement':
        return <Users className="w-5 h-5 text-cyan-400" />;
      default:
        return <Bell className="w-5 h-5 text-blue-400" />;
    }
  };

  const getNotificationColor = (type: NotificationPayload['type']) => {
    switch (type) {
      case 'report_submitted':
        return 'border-green-500 bg-green-500/10';
      case 'technical_issue':
        return 'border-red-500 bg-red-500/10';
      case 'achievement':
        return 'border-cyan-500 bg-cyan-500/10';
      default:
        return 'border-blue-500 bg-blue-500/10';
    }
  };

  return (
    <>
      {/* زر التحكم في الإشعارات */}
      <div className="fixed top-4 left-4 z-40 flex gap-2">
        <button
          onClick={() => setIsVisible(!isVisible)}
          className="p-2 rounded-lg bg-slate-900 border border-slate-700 hover:border-cyan-500 transition-all duration-300 text-cyan-400 hover:text-cyan-300"
          title={isVisible ? 'إخفاء الإشعارات' : 'إظهار الإشعارات'}
        >
          <Bell className="w-5 h-5" />
          {notifications.length > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {Math.min(notifications.length, 9)}
            </span>
          )}
        </button>
      </div>

      {/* حاوية الإشعارات */}
      {isVisible && (
        <div className="fixed bottom-4 left-4 z-50 flex flex-col gap-3 max-w-md pointer-events-none">
          {notifications.map((notification) => (
            <div
              key={notification.displayId}
              className={`
                pointer-events-auto
                p-4 rounded-lg border-l-4
                backdrop-blur-md
                shadow-lg
                animate-in slide-in-from-left-full duration-500
                ${getNotificationColor(notification.type)}
                bg-slate-900/95
                text-white
                flex items-start gap-3
              `}
            >
              {/* الأيقونة */}
              <div className="flex-shrink-0 mt-1">
                {getNotificationIcon(notification.type)}
              </div>

              {/* المحتوى */}
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-sm text-cyan-300">
                  {notification.title}
                </div>
                <div className="text-xs text-gray-300 mt-1 line-clamp-2">
                  {notification.message}
                </div>
                {notification.researcherName && (
                  <div className="text-xs text-green-400 mt-2">
                    👤 {notification.researcherName}
                    {notification.region && ` • ${notification.region}`}
                  </div>
                )}
              </div>

              {/* زر الإغلاق */}
              <button
                onClick={() => removeNotification(notification.displayId)}
                className="flex-shrink-0 text-gray-400 hover:text-white transition-colors"
                aria-label="إغلاق الإشعار"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </>
  );
}

export default NotificationCenter;
