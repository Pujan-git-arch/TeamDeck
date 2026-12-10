import { Typography, Box, Paper } from '@mui/material';

export default function Activity() {
  return (
    <Box>

      <Paper elevation={1} sx={{ p: 3 }}>
        <Typography variant="body1">
          View recent activities and updates here.
        </Typography>
      </Paper>
    </Box>
  );
}