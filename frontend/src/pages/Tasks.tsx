import { Typography, Box, Paper } from '@mui/material';

export default function Tasks() {
  return (
    <Box>

      <Paper elevation={1} sx={{ p: 3 }}>
        <Typography variant="body1">
          Manage and track your tasks here.
        </Typography>
      </Paper>
    </Box>
  );
}