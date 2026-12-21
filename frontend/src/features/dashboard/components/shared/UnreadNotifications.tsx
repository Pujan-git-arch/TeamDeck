
import {
  Box,
  Divider,
  Stack,
  Typography,
} from '@mui/material';

import DashboardWidgetCard from './DashboardWidgetCard';

import type { NotificationItem } from '../../types/dashboard';

type UnreadNotificationsProps = {
  notifications: NotificationItem[];
};

export default function UnreadNotifications({
  notifications,
}: UnreadNotificationsProps) {
  return (
    <DashboardWidgetCard title="Unread Notifications" sx={{ flex: {lg:'1 1 0%'} }}>
      <Stack divider={<Divider flexItem />}>
        {notifications.map((notification) => (
          <Box
            key={notification.id}
            display="flex"
            alignItems="flex-start"
            gap={1.5}
            py={1.5}
            sx={{ minWidth: 0 }}
          >
            <Box
              sx={{
                width: 9,
                height: 9,
                borderRadius: '50%',
                bgcolor: 'primary.main',
                flexShrink: 0,
                mt: 0.7,
              }}
            />

            <Box sx={{ minWidth: 0, flex: 1 }}>
              <Typography variant="body2" fontWeight={500}>
                {notification.message}
              </Typography>

              <Typography
                variant="caption"
                color="text.secondary"
              >
                {notification.time}
              </Typography>
            </Box>
          </Box>
        ))}

        {notifications.length === 0 && (
          <Typography
            variant="body2"
            color="text.secondary"
            textAlign="center"
            py={3}
          >
            No unread notifications.
          </Typography>
        )}
      </Stack>
    </DashboardWidgetCard>
  );
}
