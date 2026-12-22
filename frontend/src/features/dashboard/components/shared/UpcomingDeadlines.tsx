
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
  const navigate = useNavigate();

  const {
    currentPage,
    totalPages,
    visibleItems,
    emptySlots,
    handlePrevious,
    handleNext,
  } = useDashboardPagination({
    items: deadlines,
    itemsPerPage: 4,
  });

  const renderDeadline = (deadline: DeadlineItem) => (
    <Box
      display="flex"
      alignItems="center"
      gap={1}
      py={1.5}
      sx={{ minWidth: 0 }}
    >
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
  );

  return (
    <DashboardWidgetCard
      title="Upcoming deadlines"
      sx={{
        flex: { xs: '0 0 auto', lg: '1 1 0%' },
      }}
    >
      <Stack divider={<Divider flexItem />}>
        {visibleItems.map((deadline) => (
          <Box key={deadline.id}>
            {renderDeadline(deadline)}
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
            {deadlines[0] && renderDeadline(deadlines[0])}
          </Box>
        ))}

        {deadlines.length === 0 && (
          <Typography
            variant="body2"
            color="text.secondary"
            textAlign="center"
            py={3}
          >
            No upcoming deadlines.
          </Typography>
        )}
      </Stack>

      <DashboardPagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPrevious={handlePrevious}
        onNext={handleNext}
      />

      {deadlines.length > 4 && (
        <Box display="flex" justifyContent="flex-end" mt={1}>
          <Button
            variant="text"
            size="small"
            onClick={() => navigate('/tasks')}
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
