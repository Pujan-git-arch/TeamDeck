
export type ActivityItem = {
  id: string;
  userName: string;
  action: string;
  target: string;
  time: string;
};

export type NotificationItem = {
  id: string;
  message: string;
  time: string;
};

export type TeamMemberWorkload = {
  id: string;
  name: string;
  taskCount: number;
};


