
import {
  Avatar,
  Box,
  LinearProgress,
  Stack,
  Typography,
} from '@mui/material';

import DashboardWidgetCard from './DashboardWidgetCard';

import type { TeamMemberWorkload } from '../../types/dashboard';

type TeamWorkloadProps = {
  members: TeamMemberWorkload[];
};

export default function TeamWorkload({
  members,
}: TeamWorkloadProps) {
  const maxTasks = Math.max(
    ...members.map((member) => member.taskCount),
    1,
  );

  return (
    <DashboardWidgetCard title="Team Workload" sx={{ flex: {lg:'1 1 0%'} }}>
      <Stack spacing={2.5}>
        {members.map((member) => (
          <Box key={member.id}>
            <Box
              display="flex"
              alignItems="center"
              justifyContent="space-between"
              gap={1}
              mb={1}
            >
              <Box display="flex" alignItems="center" gap={1.2}>
                <Avatar
                  sx={{
                    width: 32,
                    height: 32,
                    fontSize: 13,
                  }}
                >
                  {member.name.charAt(0).toUpperCase()}
                </Avatar>

                <Typography variant="body2" fontWeight={500}>
                  {member.name}
                </Typography>
              </Box>

              <Typography
                variant="body2"
                color="text.secondary"
                fontWeight={600}
              >
                {member.taskCount} tasks
              </Typography>
            </Box>

            <LinearProgress
              variant="determinate"
              value={(member.taskCount / maxTasks) * 100}
              sx={{
                height: 7,
                borderRadius: 5,
              }}
            />
          </Box>
        ))}

        {members.length === 0 && (
          <Typography
            variant="body2"
            color="text.secondary"
            textAlign="center"
            py={3}
          >
            No team workload data available.
          </Typography>
        )}
      </Stack>
    </DashboardWidgetCard>
  );
}
