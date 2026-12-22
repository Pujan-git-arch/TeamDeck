
import {
  Box,
  IconButton,
  Typography,
} from '@mui/material';

import {
  ChevronLeft,
  ChevronRight,
} from '@mui/icons-material';

type DashboardPaginationProps = {
  currentPage: number;
  totalPages: number;
  onPrevious: () => void;
  onNext: () => void;
  showPageIndicator?: boolean;
};

export default function DashboardPagination({
  currentPage,
  totalPages,
  onPrevious,
  onNext,
  showPageIndicator = false,
}: DashboardPaginationProps) {
  if (totalPages <= 1) return null;

  return (
    <Box
      display="flex"
      justifyContent="flex-end"
      alignItems="center"
      gap={1}
      mt={2}
    >
      {showPageIndicator && (
        <Typography variant="caption" color="text.secondary">
          {currentPage + 1} / {totalPages}
        </Typography>
      )}

      <IconButton
        onClick={onPrevious}
        disabled={currentPage === 0}
        size="small"
      >
        <ChevronLeft />
      </IconButton>

      <IconButton
        onClick={onNext}
        disabled={currentPage === totalPages - 1}
        size="small"
      >
        <ChevronRight />
      </IconButton>
    </Box>
  );
}
