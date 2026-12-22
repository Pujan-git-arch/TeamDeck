
import { Box } from '@mui/material';

import DashboardHeader from '../features/dashboard/components/shared/DashboardHeader';
import QuickOverview from '../features/dashboard/components/shared/QuickOverview';
import TaskStatusChart from '../features/dashboard/components/shared/TaskStatusChart';
import MyTasks from '../features/dashboard/components/shared/MyTasks';
import ProjectsSection from '../features/projects/components/ProjectsSection';
import UpcomingDeadlines from '../features/dashboard/components/shared/UpcomingDeadlines';
import RecentActivities from '../features/dashboard/components/shared/RecentActivities';
import UnreadNotifications from '../features/dashboard/components/shared/UnreadNotifications';
import TeamWorkload from '../features/dashboard/components/shared/TeamWorkload';

import type { TaskItem } from '../features/tasks/types/task';
import { projectsData } from '../features/projects/data/projectsData';
import { upcomingDeadlinesData,recentActivitiesData,unreadNotificationsData,teamWorkloadData } from '../features/dashboard/data/dashboardData';

const taskStatusData = [
  { label: 'To Do', value: 12, color: '#64748b' },
  { label: 'In Progress', value: 10, color: '#3b82f6' },
  { label: 'Review', value: 6, color: '#f59e0b' },
  { label: 'Done', value: 12, color: '#16a34a' },
];



const myTasks: TaskItem[] = [
  {
    id: '1',
    title: 'Fix login redirect bug',
    priority: 'urgent',
    status: 'in_progress',
    dueDate: '2026-12-20',
    createdAt: '2026-12-18T10:00:00',
  },
  {
    id: '2',
    title: 'Design project cover picker',
    priority: 'high',
    status: 'review',
    dueDate: '2026-12-23',
    createdAt: '2026-12-19T11:00:00',
  },
  {
    id: '3',
    title: 'Write API docs for comments',
    priority: 'medium',
    status: 'todo',
    dueDate: '2026-12-25',
    createdAt: '2026-12-17T09:00:00',
  },
  {
    id: '4',
    title: 'Update member role dialog',
    priority: 'low',
    status: 'todo',
    dueDate: '2026-12-28',
    createdAt: '2026-12-16T14:00:00',
  },
  {
    id: '5',
    title: 'Implement notification panel',
    priority: 'urgent',
    status: 'todo',
    dueDate: '2026-12-22',
    createdAt: '2026-12-20T12:00:00',
  },
  {
    id: '6',
    title: 'Improve dashboard responsiveness',
    priority: 'high',
    status: 'in_progress',
    dueDate: '2026-12-30',
    createdAt: '2026-12-15T10:00:00',
  },
  {
    id: '7',
    title: 'Add task filtering',
    priority: 'medium',
    status: 'todo',
    dueDate: null,
    createdAt: '2026-12-21T08:00:00',
  },
  {
    id: '8',
    title: 'Review project permissions',
    priority: 'low',
    status: 'todo',
    dueDate: null,
    createdAt: '2026-12-14T09:00:00',
  },
];


export default function Dashboard() {
  return (
    <Box
      sx={{
        width: '100%',
        minWidth: 0,
        display: 'flex',
        flexDirection: 'column',
        gap: 1,
      }}
    >
      <DashboardHeader
        title="Good morning, Admin"
        description="You have 4 tasks due this week and 1 overdue."
      />

      <QuickOverview />

      {/* Dashboard Bottom Section */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: {
            xs: 'column',
            lg: 'row',
          },
          gap: 3,
          width: '100%',
          minWidth: 0,
          alignItems: 'stretch',
        }}
      >
        <MyTasks tasks={myTasks} />

        <TaskStatusChart data={taskStatusData} />
      </Box>
            <Box
        sx={{
          display: 'flex',
          flexDirection: {
            xs: 'column',
            lg: 'row',
          },
          gap: 3,
          width: '100%',
          minWidth: 0,
          alignItems: 'stretch',
        }}
      >
        
      <ProjectsSection projects={projectsData} />
      <UpcomingDeadlines deadlines={upcomingDeadlinesData} />
      </Box>

      <Box
        alignItems="stretch"
        flexWrap="wrap"

        sx={{
          display: 'flex',
          flexDirection: {
            xs: 'column',
            lg: 'row',
          },
          gap: 2,
          width: '100%',
          minWidth: 0,
        }}
      >
        
      

        <RecentActivities activities={recentActivitiesData} />
        <UnreadNotifications notifications={unreadNotificationsData} />
        <TeamWorkload members={teamWorkloadData} />



      </Box>


      

      
    </Box>
  );
}
