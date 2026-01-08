import { useEffect, useRef, useCallback } from 'react';

/**
 * نظام الإشعارات اللحظية المتقدم
 * يدعم:
 * - Polling دوري لفحص التقارير الجديدة
 * - تنبيهات صوتية وبصرية
 * - مزامنة بين علامات التبويب المختلفة
 */

export interface NotificationPayload {
  id: string;
  type: 'report_submitted' | 'technical_issue' | 'achievement' | 'system';
  title: string;
  message: string;
  researcherName?: string;
  region?: string;
  timestamp: number;
  isGlobal?: boolean;
  sound?: boolean;
}

interface NotificationConfig {
  checkInterval?: number;
  enableSound?: boolean;
}

const DEFAULT_CONFIG: NotificationConfig = {
  checkInterval: 15000, // 15 ثانية
  enableSound: true,
};

export function useRealtimeNotifications(
  onNotification: (notification: NotificationPayload) => void,
  config: NotificationConfig = {}
) {
  const mergedConfig = { ...DEFAULT_CONFIG, ...config };
  const pollingIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const lastReportCountRef = useRef<number>(0);

  /**
   * تشغيل صوت التنبيه
   */
  const playNotificationSound = useCallback(async () => {
    if (!mergedConfig.enableSound) return;

    try {
      // استخدام عدة مصادر صوتية للموثوقية
      const audioSources = [
        'https://assets.mixkit.co/active_storage/sfx/2354/2354-preview.mp3',
        'https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3',
      ];

      for (const src of audioSources) {
        try {
          const audio = new Audio(src);
          audio.volume = 0.4;
          await audio.play();
          return;
        } catch (e) {
          continue;
        }
      }
    } catch (error) {
      console.warn('Failed to play notification sound:', error);
    }
  }, [mergedConfig.enableSound]);

  /**
   * إرسال إشعار عبر Broadcast Channel (مزامنة بين علامات التبويب)
   */
  const broadcastNotification = useCallback(
    (notification: NotificationPayload) => {
      if (typeof BroadcastChannel !== 'undefined') {
        try {
          const channel = new BroadcastChannel('researcher-notifications');
          channel.postMessage(notification);
          channel.close();
        } catch (e) {
          console.warn('BroadcastChannel not available:', e);
        }
      }
    },
    []
  );

  /**
   * إنشاء وإرسال إشعار
   */
  const createNotification = useCallback(
    async (payload: NotificationPayload) => {
      // تشغيل الصوت
      await playNotificationSound();

      // بث للعلامات الأخرى
      broadcastNotification(payload);

      // استدعاء callback المستخدم
      onNotification(payload);
    },
    [playNotificationSound, broadcastNotification, onNotification]
  );

  /**
   * فحص التقارير الجديدة من Google Sheets
   */
  const checkForNewReports = useCallback(async () => {
    try {
      // محاولة جلب البيانات من Google Apps Script
      const GOOGLE_APPS_SCRIPT_URL =
        'https://script.google.com/macros/s/AKfycbwukHQIigVpk5gTVpPq4FI_o3GC8LsjVdWVTn6-uN0NF7jlxGxWTwVGcEqJh3QXOeNi/exec';

      const response = await fetch(
        `${GOOGLE_APPS_SCRIPT_URL}?type=reports&t=${Date.now()}`,
        {
          method: 'GET',
          mode: 'cors',
        }
      );

      if (!response.ok) return;

      const data = await response.json();

      if (!data.reports || !Array.isArray(data.reports)) return;

      const currentCount = data.reports.length;
      const previousCount = lastReportCountRef.current;

      // إذا كان هناك تقارير جديدة
      if (currentCount > previousCount) {
        const newReports = data.reports.slice(0, currentCount - previousCount);

        for (const report of newReports) {
          const notification: NotificationPayload = {
            id: `report_${Date.now()}_${Math.random()}`,
            type: 'report_submitted',
            title: '📊 تقرير يومي جديد',
            message: `قام الباحث ${report.researcherName || 'غير معروف'} بإرسال تقريره اليومي من ${report.region || 'منطقة غير محددة'}`,
            researcherName: report.researcherName,
            region: report.region,
            timestamp: Date.now(),
            isGlobal: true,
            sound: true,
          };

          await createNotification(notification);
        }

        lastReportCountRef.current = currentCount;
      }
    } catch (error) {
      console.warn('Error checking for new reports:', error);
    }
  }, [createNotification]);

  /**
   * الاستماع للإشعارات من علامات تبويب أخرى
   */
  useEffect(() => {
    if (typeof BroadcastChannel === 'undefined') return;

    try {
      const channel = new BroadcastChannel('researcher-notifications');

      channel.onmessage = (event) => {
        const notification = event.data as NotificationPayload;
        onNotification(notification);
      };

      return () => channel.close();
    } catch (e) {
      console.warn('BroadcastChannel setup failed:', e);
    }
  }, [onNotification]);

  /**
   * بدء الفحص الدوري
   */
  useEffect(() => {
    // فحص فوري عند التحميل
    checkForNewReports();

    // بدء الفحص الدوري
    pollingIntervalRef.current = setInterval(
      checkForNewReports,
      mergedConfig.checkInterval
    );

    return () => {
      if (pollingIntervalRef.current) {
        clearInterval(pollingIntervalRef.current);
      }
    };
  }, [checkForNewReports, mergedConfig.checkInterval]);

  return {
    createNotification,
    checkForNewReports,
  };
}
