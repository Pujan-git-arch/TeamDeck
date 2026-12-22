
import { useNavigate } from 'react-router-dom';

import {
  Avatar,
  Box,
  Button,
  LinearProgress,
  Stack,
  Typography,
} from '@mui/material';

import DashboardWidgetCard from './DashboardWidgetCard';
import DashboardPagination from './shared/DashboardPagination';

import useDashboardPagination from '../../hooks/useDashboardPagination';

import type { TeamMemberWorkload } from '../../types/dashboard';

type TeamWorkloadProps = {
  members: TeamMemberWorkload[];
};

export default function TeamWorkload({
  members,
}: TeamWorkloadProps) {
  const navigate = useNavigate();

  // Sort members by highest workload first
  const sortedMembers = [...members].sort(
    (a, b) => b.taskCount - a.taskCount,
  );

  // Calculate maximum workload using all members
  const maxTasks = Math.max(
    ...sortedMembers.map((member) => member.taskCount),
    1,
  );

  // Reusable pagination
  const {
    currentPage,
    totalPages,
    visibleItems,
    emptySlots,
    handlePrevious,
    handleNext,
  } = useDashboardPagination({
    items: sortedMembers,
    itemsPerPage: 4,
  });

  const renderMember = (member: TeamMemberWorkload) => (
    <Box>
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
  );

  return (
    <DashboardWidgetCard
      title="Team Workload"
      sx={{ flex: { lg: '1 1 0%' } }}
    >
      <Stack spacing={2.5}>
        {visibleItems.map((member) => (
          <Box key={member.id}>
            {renderMember(member)}
          </Box>
        ))}

        {/* Invisible placeholders to preserve widget dimensions */}
        {Array.from({ length: emptySlots }).map((_, index) => (
          <Box
            key={`empty-${currentPage}-${index}`}
            sx={{
              visibility: 'hidden',
              pointerEvents: 'none',
            }}
            aria-hidden="true"
          >
            {sortedMembers[0] && renderMember(sortedMembers[0])}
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

      {/* Previous / Next pagination */}
      <DashboardPagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPrevious={handlePrevious}
        onNext={handleNext}
      />

      {/* Show More */}
      {members.length > 4 && (
        <Box display="flex" justifyContent="flex-end" mt={1}>
          <Button
            variant="text"
            size="small"
            onClick={() => navigate('/team')}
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
