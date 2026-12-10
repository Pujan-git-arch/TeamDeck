import { Box } from '@mui/material';
import DashboardHeader from '../features/dashboard/components/shared/DashboardHeader';
import QuickOverview from '../features/dashboard/components/shared/QuickOverview';
import TaskStatusChart from '../features/dashboard/components/shared/TaskStatusChart';

const taskStatusData = [
  { label: 'To Do', value: 12, color: '#64748b' },
  { label: 'In Progress', value: 10, color: '#3b82f6' },
  { label: 'Review', value: 6, color: '#f59e0b' },
  { label: 'Done', value: 12, color: '#16a34a' },
];
export default function Dashboard() {
  return (
    <Box sx={{width: '100%', display:"flex", flexDirection:"column",gap:1}}>
      <DashboardHeader
        title="Good morning, Admin"
        description="You have 4 tasks due this week and 1 overdue."
        />
      <QuickOverview/>
      <TaskStatusChart data={taskStatusData} />
    </Box>

  );
}