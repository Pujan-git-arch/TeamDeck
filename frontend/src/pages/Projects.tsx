import { Typography, Box, Paper } from '@mui/material';

export default function Projects() {
  return (
    <Box>


      <Paper elevation={1} sx={{ p: 3 }}>
        <Typography variant="body1">
          Manage and track your projects here.
        </Typography>
      </Paper>
    </Box>
  );
}