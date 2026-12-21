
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
} from '@mui/material';

import { useTable } from '@tanstack/react-table';

import {
  taskColumns,
  taskTableFeatures,
} from '../../../tasks/components/TaskColumns';

import type { TaskItem } from '../../../tasks/types/task';

type MyTasksProps = {
  tasks: TaskItem[];
};

export default function MyTasks({ tasks }: MyTasksProps) {
  const table = useTable({
    features: taskTableFeatures,
    columns: taskColumns,
    data: tasks,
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
                table.getRowModel().rows.map((row) => (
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
                ))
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
      </CardContent>
    </Card>
  );
}
