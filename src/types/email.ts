export interface Email {
  id: string;
  sender: string;
  senderEmail: string;
  recipient?: string;
  subject: string;
  preview: string;
  body: string;
  timestamp: string;
  isRead: boolean;
  isStarred: boolean;
  category: 'primary' | 'social' | 'promotions';
  isSent?: boolean;
  hasAttachment?: boolean;
  avatar?: string;
}

export interface EmailCategory {
  id: string;
  name: string;
  icon: string;
  count: number;
}
