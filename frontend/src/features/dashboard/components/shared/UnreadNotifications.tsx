
import {
  Box,
  Button,
  Divider,
  Stack,
  Typography,
} from '@mui/material';

import { useNavigate } from 'react-router-dom';

import DashboardWidgetCard from './DashboardWidgetCard';
import DashboardPagination from './shared/DashboardPagination';

import useDashboardPagination from '../../hooks/useDashboardPagination';

import type { NotificationItem } from '../../types/dashboard';

type UnreadNotificationsProps = {
  notifications: NotificationItem[];
};

export default function UnreadNotifications({
  notifications,
}: UnreadNotificationsProps) {
  const navigate = useNavigate();

  const sortedNotifications = [...notifications].sort(
    (a, b) => {
      const dateA = new Date(a.time).getTime();
      const dateB = new Date(b.time).getTime();

      const validA = !Number.isNaN(dateA);
      const validB = !Number.isNaN(dateB);

      if (validA && validB) return dateB - dateA;

      return 0;
    },
  );

  const {
    currentPage,
    totalPages,
    visibleItems,
    emptySlots,
    handlePrevious,
    handleNext,
  } = useDashboardPagination({
    items: sortedNotifications,
    itemsPerPage: 3,
  });

  const renderNotification = (notification: NotificationItem) => (
    <Box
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

        <Typography variant="caption" color="text.secondary">
          {notification.time}
        </Typography>
      </Box>
    </Box>
  );

  return (
    <DashboardWidgetCard
      title="Unread Notifications"
      sx={{ flex: { lg: '1 1 0%' } }}
    >
      <Stack divider={<Divider flexItem />}>
        {visibleItems.map((notification) => (
          <Box key={notification.id}>
            {renderNotification(notification)}
          </Box>
        ))}

        {/* Invisible placeholders to preserve widget height */}
        {Array.from({ length: emptySlots }).map((_, index) => (
          <Box
            key={`empty-${currentPage}-${index}`}
            sx={{
              visibility: 'hidden',
              pointerEvents: 'none',
            }}
            aria-hidden="true"
          >
            {sortedNotifications[0] &&
              renderNotification(sortedNotifications[0])}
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

      <DashboardPagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPrevious={handlePrevious}
        onNext={handleNext}
      />

      {sortedNotifications.length > 3 && (
        <Box display="flex" justifyContent="flex-end" mt={1}>
          <Button
            variant="text"
            size="small"
            onClick={() => navigate('/notifications')}
            sx={{
              textTransform: 'none',
              fontWeight: 600,
            }}
          >
            Show More
          </Button>
        </Box>
      )}
    </DashboardWidgetCard>
  );
}
