
import {
  Avatar,
  Box,
  Divider,
  Stack,
  Typography,
} from '@mui/material';

import DashboardWidgetCard from './DashboardWidgetCard';

import type { ActivityItem } from '../../types/dashboard';

type RecentActivitiesProps = {
  activities: ActivityItem[];
};

export default function RecentActivities({
  activities,
}: RecentActivitiesProps) {
  return (
    <DashboardWidgetCard title="Recent Activities" sx={{flex: {lg:'2 1 0%'}}}>
      <Stack divider={<Divider flexItem />}>
        {activities.map((activity) => (
          <Box
            key={activity.id}
            display="flex"
            alignItems="center"
            gap={1.5}
            py={1.5}
            sx={{ minWidth: 0 }}
          >
            <Avatar
              sx={{
                width: 36,
                height: 36,
                fontSize: 14,
                flexShrink: 0,
              }}
            >
              {activity.userName.charAt(0).toUpperCase()}
            </Avatar>

            <Box sx={{ minWidth: 0, flex: 1 }}>
              <Typography variant="body2">
                <Box component="span" fontWeight={600}>
                  {activity.userName}
                </Box>{' '}
                {activity.action}{' '}
                <Box component="span" fontWeight={600}>
                  {activity.target}
                </Box>
              </Typography>

              <Typography
                variant="caption"
                color="text.secondary"
              >
                {activity.time}
              </Typography>
            </Box>
          </Box>
        ))}

        {activities.length === 0 && (
          <Typography
            variant="body2"
            color="text.secondary"
            textAlign="center"
            py={3}
          >
            No recent activities.
          </Typography>
        )}
      </Stack>
    </DashboardWidgetCard>
  );
}
