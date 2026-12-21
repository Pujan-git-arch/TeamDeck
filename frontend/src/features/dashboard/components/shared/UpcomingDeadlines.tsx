
import {
  Box,
  Divider,
  Stack,
  Typography,
} from '@mui/material';

import DashboardWidgetCard from './DashboardWidgetCard';

export type DeadlineItem = {
  id: string;
  date: string;
  taskName: string;
};

type UpcomingDeadlinesProps = {
  deadlines: DeadlineItem[];
};

export default function UpcomingDeadlines({
  deadlines,
}: UpcomingDeadlinesProps) {
  return (
    <DashboardWidgetCard
      title="Upcoming deadlines"
      sx={{
    flex: { xs: '0 0 auto', lg: '1 1 0%' },
  }}

    >
      <Stack divider={<Divider flexItem />}>
        {deadlines.map((deadline) => (
          <Box
            key={deadline.id}
            display="flex"
            alignItems="center"
            gap={1}
            py={1.5}
            sx={{ minWidth: 0 }}
          >
            {/* Due Date */}
            <Typography
              variant="body2"
              fontWeight={600}
              sx={{
                minWidth: 48,
                flexShrink: 0,
              }}
            >
              {deadline.date}
            </Typography>

            {/* Task Name */}
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{
                minWidth: 0,
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {deadline.taskName}
            </Typography>
          </Box>
        ))}
      </Stack>
    </DashboardWidgetCard>
  );
}
