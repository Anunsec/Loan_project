// ── Notification Enums ──
export enum NotificationCategory {
  EMI = 'EMI',
  UNDERWRITING = 'UNDERWRITING',
  COLLECTIONS = 'COLLECTIONS',
  GENERAL = 'GENERAL'
}

export enum NotificationStatus {
  UNREAD = 'UNREAD',
  READ = 'READ'
}

// ── Notification DTOs ──
export interface NotificationRequest {
  userId: number;
  message: string;
  category: NotificationCategory;
}

export interface NotificationResponse {
  notificationId: number;
  userId: number;
  message: string;
  category: NotificationCategory;
  status: NotificationStatus;
  createdDate: string;
}
