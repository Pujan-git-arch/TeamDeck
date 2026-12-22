
import {
  Avatar,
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

import type { ActivityItem } from '../../types/dashboard';

type RecentActivitiesProps = {
  activities: ActivityItem[];
};

export default function RecentActivities({
  activities,
}: RecentActivitiesProps) {
  const navigate = useNavigate();

  const sortedActivities = [...activities].sort(
    (a, b) =>
      new Date(b.time).getTime() -
      new Date(a.time).getTime(),
  );

  const {
    currentPage,
    totalPages,
    visibleItems,
    emptySlots,
    handlePrevious,
    handleNext,
  } = useDashboardPagination({
    items: sortedActivities,
    itemsPerPage: 4,
  });

  const renderActivity = (activity: ActivityItem) => (
    <Box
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

        <Typography variant="caption" color="text.secondary">
          {activity.time}
        </Typography>
      </Box>
    </Box>
  );

  return (
    <DashboardWidgetCard
      title="Recent Activities"
      sx={{ flex: { lg: '2 1 0%' } }}
    >
      <Stack divider={<Divider flexItem />}>
        {visibleItems.map((activity) => (
          <Box key={activity.id}>
            {renderActivity(activity)}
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
            {sortedActivities[0] && renderActivity(sortedActivities[0])}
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

      <DashboardPagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPrevious={handlePrevious}
        onNext={handleNext}
      />

      {sortedActivities.length > 4 && (
        <Box display="flex" justifyContent="flex-end" mt={1}>
          <Button
            variant="text"
            size="small"
            onClick={() => navigate('/activities')}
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
