
import {
  Box,
  Card,
  CardContent,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Button,
} from '@mui/material';

import { useTable } from '@tanstack/react-table';
import { useNavigate } from 'react-router-dom';

import DashboardPagination from './shared/DashboardPagination';
import useDashboardPagination from '../../hooks/useDashboardPagination';

import {
  taskColumns,
  taskTableFeatures,
} from '../../../tasks/components/TaskColumns';

import type { TaskItem } from '../../../tasks/types/task';

type MyTasksProps = {
  tasks: TaskItem[];
};

const priorityOrder = {
  urgent: 4,
  high: 3,
  medium: 2,
  low: 1,
};

function getDeadlineScore(dueDate: string | null): number {
  if (!dueDate) return 0;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const deadline = new Date(dueDate);

  if (Number.isNaN(deadline.getTime())) return 0;

  deadline.setHours(0, 0, 0, 0);

  const daysUntilDue = Math.round(
    (deadline.getTime() - today.getTime()) /
      (1000 * 60 * 60 * 24),
  );

  if (daysUntilDue < 0) return 7;
  if (daysUntilDue === 0) return 6;
  if (daysUntilDue === 1) return 5;
  if (daysUntilDue <= 3) return 4;
  if (daysUntilDue <= 7) return 3;

  return 2;
}

function sortTasks(tasks: TaskItem[]): TaskItem[] {
  return [...tasks]
    .filter((task) => task.status !== 'done')
    .sort((a, b) => {
      const deadlineDifference =
        getDeadlineScore(b.dueDate) -
        getDeadlineScore(a.dueDate);

      if (deadlineDifference !== 0) {
        return deadlineDifference;
      }

      const priorityDifference =
        priorityOrder[b.priority] -
        priorityOrder[a.priority];

      if (priorityDifference !== 0) {
        return priorityDifference;
      }

      return (
        new Date(b.createdAt).getTime() -
        new Date(a.createdAt).getTime()
      );
    });
}

export default function MyTasks({ tasks }: MyTasksProps) {
  const navigate = useNavigate();

  const sortedTasks = sortTasks(tasks);

  const {
    currentPage,
    totalPages,
    visibleItems,
    emptySlots,
    handlePrevious,
    handleNext,
  } = useDashboardPagination({
    items: sortedTasks,
    itemsPerPage: 5,
  });

  const table = useTable({
    features: taskTableFeatures,
    columns: taskColumns,
    data: visibleItems,
  });

  return (
    <Card
      variant="outlined"
      sx={{
        flex: { xs: '1 1 100%', lg: '2 1 0%' },
        minWidth: 0,
        width: '100%',
        borderRadius: 3,
      }}
    >
      <CardContent sx={{ minWidth: 0 }}>
        <Typography variant="h6" fontWeight={600} mb={5}>
          My Tasks
        </Typography>

        <TableContainer
          component={Paper}
          elevation={0}
          sx={{
            width: '100%',
            maxWidth: '100%',
            overflowX: 'auto',
          }}
        >
          <Table
            size="small"
            sx={{
              minWidth: 500,
              width: '100%',
            }}
          >
            <TableHead>
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <TableCell
                      key={header.id}
                      sx={{ whiteSpace: 'nowrap' }}
                    >
                      {header.isPlaceholder
                        ? null
                        : <table.FlexRender header={header} />}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableHead>

            <TableBody>
              {table.getRowModel().rows.length > 0 ? (
                <>
                  {table.getRowModel().rows.map((row) => (
                    <TableRow key={row.id}>
                      {row.getAllCells().map((cell) => (
                        <TableCell
                          key={cell.id}
                          sx={{ whiteSpace: 'nowrap' }}
                        >
                          <table.FlexRender cell={cell} />
                        </TableCell>
                      ))}
                    </TableRow>
                  ))}

                  {/* Invisible rows to preserve table height */}
                  {Array.from({ length: emptySlots }).map((_, index) => (
                    <TableRow
                      key={`empty-${currentPage}-${index}`}
                      sx={{ visibility: 'hidden' }}
                      aria-hidden="true"
                    >
                      {taskColumns.map((column, cellIndex) => (
                        <TableCell key={cellIndex}>
                          <Box sx={{ visibility: 'hidden' }}>
                            Placeholder
                          </Box>
                        </TableCell>
                      ))}
                    </TableRow>
                  ))}
                </>
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={taskColumns.length}
                    align="center"
                  >
                    <Typography color="text.secondary" py={3}>
                      No tasks available.
                    </Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>

        <DashboardPagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPrevious={handlePrevious}
          onNext={handleNext}
        />

        {sortedTasks.length > 5 && (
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
      </CardContent>
    </Card>
  );
}
