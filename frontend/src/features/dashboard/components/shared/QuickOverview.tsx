import { Grid } from '@mui/material';
import StatCard from './StatCard';

import AssignmentOutlinedIcon from '@mui/icons-material/AssignmentOutlined';
import EventAvailableOutlinedIcon from '@mui/icons-material/EventAvailableOutlined';
import WarningAmberRoundedIcon from '@mui/icons-material/WarningAmberRounded';
import CheckCircleOutlineRoundedIcon from '@mui/icons-material/CheckCircleOutlineRounded';


export default function QuickOverview() {


    return(


<Grid container spacing={2} >
        <Grid size={{xs:12,sm:6,md:3}} >
          <StatCard
            title="Open tasks"
            value={12}
            helperText="Tasks assigned to you"
            icon={<AssignmentOutlinedIcon/>}
          />

        </Grid>

        <Grid size={{xs:12,sm:6,md:3}}>

          <StatCard
            title="Due this week"
            value={4}
            helperText="Tasks due this week"
            icon={<EventAvailableOutlinedIcon/>}
          />
        </Grid>

        <Grid size={{xs:12,sm:6,md:3}}>

          <StatCard
            title="Overdue"
            value={1}
            helperText="Tasks past their deadline"
            icon={<WarningAmberRoundedIcon/>}
          />
        </Grid>

        <Grid size={{xs:12,sm:6,md:3}}>

          <StatCard
            title="Completed"
            value={28}
            helperText="Completed tasks"
            icon={<CheckCircleOutlineRoundedIcon/>}
          />

        </Grid>

      </Grid>
    )
}
