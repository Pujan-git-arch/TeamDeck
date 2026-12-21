import{
    createColumnHelper,
    tableFeatures,
} from '@tanstack/react-table';

import { Chip } from '@mui/material';

import type { TaskItem, TaskPriority, TaskStatus } from '../types/task';

//Defines features used by this table

export const taskTableFeatures = tableFeatures({});

/*
This creates a helper for defining columns with TypeScript type safety.
We're telling TanStack:
- Which table features we're using.
- What type of data each row contains.
*/
const columnHelper = createColumnHelper<
    typeof taskTableFeatures,
    TaskItem
>();

const priorityColors : Record<
    TaskPriority,
    'error'|'warning'|'info'|'default'
    >={
        urgent:'error',
        high:'warning',
        medium:'info',
        low:'default',
    }
const statusLabels: Record<
    TaskStatus, 
    string> = {
        todo: 'To Do',
        in_progress: 'In Progress',
        review: 'Review',
        done: 'Done',
    };


export const taskColumns = columnHelper.columns([
    columnHelper.accessor('title',{
        header:'Task',
    }), // accessorkey is title and header is Task
    columnHelper.accessor('priority',{
        header:'Priority',
        cell: (info) => {
            const priority =info.getValue();

            return(
                <Chip
                    label={priority}
                    color={priorityColors[priority]}
                    size="small"
                />
            )
        }
    }),
    columnHelper.accessor('status',{
        header:'Status',
        cell:(info) => {
            return(
            <Chip
                label={statusLabels[info.getValue()]}
                size='small'
                variant='outlined'
            />
        )
    }
    }),
    columnHelper.accessor('dueDate',{
        header:"Due Date"
    })
])
