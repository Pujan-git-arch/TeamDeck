import type {Navigation} from '@toolpad/core';


import DashboardIcon from '@mui/icons-material/Dashboard';
import FolderIcon from '@mui/icons-material/Folder';
import AssignmentIcon from '@mui/icons-material/Assignment';
import PeopleIcon from '@mui/icons-material/People';
import TimelineIcon from '@mui/icons-material/Timeline';

const NAVIGATION: Navigation = [
    {
        kind: 'header',
        title:'Workspace',
    },
    {
        segment: 'dashboard',
        title: 'Dashboard',
        icon: <DashboardIcon />,

    },
    {segment: 'projects',
        title: 'Projects',
        icon: <FolderIcon />,
    },
    {
        segment: 'tasks',
        title: 'Tasks',
        icon: <AssignmentIcon />,
    },
    {
        kind: 'header',
        title: 'Management',
    },
    {
        segment:'users',
        title: 'Users',
        icon: <PeopleIcon />,
    },
    {
        segment:"activity",
        title: 'Activity',
        icon: <TimelineIcon />,
    }
];

export default NAVIGATION;