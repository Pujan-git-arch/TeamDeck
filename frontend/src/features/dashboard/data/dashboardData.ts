
import type { DeadlineItem } from "../components/shared/UpcomingDeadlines";
import type {
  ActivityItem,
  TeamMemberWorkload,
  NotificationItem,
} from "../types/dashboard";

export const upcomingDeadlinesData: DeadlineItem[] = [
  { id: '1', date: 'Tue 22', taskName: 'Fix login redirect bug' },
  { id: '2', date: 'Wed 23', taskName: 'Design project cover picker' },
  { id: '3', date: 'Thu 24', taskName: 'Write API docs for comments' },
  { id: '4', date: 'Fri 25', taskName: 'Update member role dialog' },
  { id: '5', date: 'Sat 26', taskName: 'Mobile App beta build' },
  { id: '6', date: 'Sun 27', taskName: 'Implement notification panel' },
  { id: '7', date: 'Mon 28', taskName: 'Review project permissions' },
  { id: '8', date: 'Tue 29', taskName: 'Complete dashboard testing' },
  { id: '9', date: 'Wed 30', taskName: 'Update user profile page' },
  { id: '10', date: 'Thu 31', taskName: 'Finalize project documentation' },
];

export const recentActivitiesData: ActivityItem[] = [
  {
    id: '1',
    userName: 'Maya',
    action: 'moved',
    target: '"Footer layout" to Done',
    time: '2026-12-22T10:30:00+05:45',
  },
  {
    id: '2',
    userName: 'Ravi',
    action: 'commented on',
    target: '"Fix login redirect bug"',
    time: '2026-12-22T10:00:00+05:45',
  },
  {
    id: '3',
    userName: 'Sita',
    action: 'uploaded',
    target: 'wireframes.pdf',
    time: '2026-12-22T09:30:00+05:45',
  },
  {
    id: '4',
    userName: 'Maya',
    action: 'added Dev to',
    target: 'Mobile App',
    time: '2026-12-22T09:00:00+05:45',
  },
  {
    id: '5',
    userName: 'Aarav',
    action: 'created',
    target: '"Implement notification panel"',
    time: '2026-12-22T08:30:00+05:45',
  },
  {
    id: '6',
    userName: 'Ravi',
    action: 'changed priority of',
    target: '"API documentation" to Urgent',
    time: '2026-12-21T17:45:00+05:45',
  },
  {
    id: '7',
    userName: 'Sita',
    action: 'completed',
    target: '"Update member role dialog"',
    time: '2026-12-21T16:30:00+05:45',
  },
  {
    id: '8',
    userName: 'Maya',
    action: 'assigned',
    target: '"Mobile App beta build" to Ravi',
    time: '2026-12-21T15:00:00+05:45',
  },
  {
    id: '9',
    userName: 'Aarav',
    action: 'created',
    target: '"Review project permissions"',
    time: '2026-12-21T13:30:00+05:45',
  },
  {
    id: '10',
    userName: 'Ravi',
    action: 'updated',
    target: '"Dashboard responsiveness"',
    time: '2026-12-21T11:00:00+05:45',
  },
];

export const unreadNotificationsData: NotificationItem[] = [
  { id: '1', message: 'Ravi assigned you "Fix login redirect bug"', time: '5 minutes ago' },
  { id: '2', message: 'New comment on "Design project cover picker"', time: '20 minutes ago' },
  { id: '3', message: 'You were added to Q1 Marketing', time: '1 hour ago' },
  { id: '4', message: 'Maya mentioned you in a comment', time: '2 hours ago' },
  { id: '5', message: 'Your task "API documentation" is due tomorrow', time: '3 hours ago' },
  { id: '6', message: 'Ravi completed "Update member role dialog"', time: '4 hours ago' },
  { id: '7', message: 'New task assigned: "Mobile App beta build"', time: '5 hours ago' },
  { id: '8', message: 'Sita uploaded a new project attachment', time: 'Yesterday' },
  { id: '9', message: 'Your task priority was changed to Urgent', time: 'Yesterday' },
  { id: '10', message: 'You were mentioned in Mobile App discussion', time: 'Yesterday' },
];

export const teamWorkloadData: TeamMemberWorkload[] = [
  { id: '1', name: 'Maya', taskCount: 9 },
  { id: '2', name: 'Ravi', taskCount: 6 },
  { id: '3', name: 'Sita', taskCount: 3 },
  { id: '4', name: 'Aarav', taskCount: 12 },
  { id: '5', name: 'Priya', taskCount: 7 },
  { id: '6', name: 'Anish', taskCount: 5 },
  { id: '7', name: 'Samir', taskCount: 10 },
  { id: '8', name: 'Nisha', taskCount: 4 },
];
