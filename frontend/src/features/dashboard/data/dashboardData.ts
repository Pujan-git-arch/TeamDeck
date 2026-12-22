
import type { DeadlineItem } from "../components/shared/UpcomingDeadlines";
import type { ActivityItem, TeamMemberWorkload, NotificationItem } from "../types/dashboard";

export const upcomingDeadlinesData: DeadlineItem[] = [
  {
    id: '1',
    date: 'Tue 10',
    taskName: 'Design project cover picker',
  },
  {
    id: '2',
    date: 'Fri 13',
    taskName: 'Write API docs for comments',
  },
  {
    id: '3',
    date: 'Mon 16',
    taskName: 'Update member role dialog',
  },
  {
    id: '4',
    date: 'Thu 19',
    taskName: 'Mobile App beta build',
  },

];

export const recentActivitiesData: ActivityItem[] = [
  {
    id: '1',
    userName: 'Maya',
    action: 'moved',
    target: '"Footer layout" to Done',
    time: '10 minutes ago',
  },
  {
    id: '2',
    userName: 'Ravi',
    action: 'commented on',
    target: '"Fix login redirect bug"',
    time: '30 minutes ago',
  },
  {
    id: '3',
    userName: 'Sita',
    action: 'uploaded',
    target: 'wireframes.pdf',
    time: '1 hour ago',
  },
  {
    id: '4',
    userName: 'Maya',
    action: 'added Dev to',
    target: 'Mobile App',
    time: '2 hours ago',
  },
];
export const unreadNotificationsData: NotificationItem[] = [
  {
    id: '1',
    message: 'Ravi assigned you "Fix login redirect bug"',
    time: '5 minutes ago',
  },
  {
    id: '2',
    message: 'New comment on "Design project cover picker"',
    time: '20 minutes ago',
  },
  {
    id: '3',
    message: 'You were added to Q1 Marketing',
    time: '1 hour ago',
  },
];

export const teamWorkloadData: TeamMemberWorkload[] = [
  {
    id: '1',
    name: 'Maya',
    taskCount: 9,
  },
  {
    id: '2',
    name: 'Ravi',
    taskCount: 6,
  },
  {
    id: '3',
    name: 'Sita',
    taskCount: 3,
  },
];

