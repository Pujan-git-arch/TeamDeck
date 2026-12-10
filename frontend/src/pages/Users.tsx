import { Typography, Box, Paper } from '@mui/material';

export default function Users() {
  return (
    <Box>
      <Paper elevation={1} sx={{ p: 3 }}>
        <Typography variant="body1">
          Manage and view TeamDeck users here.
        </Typography>
      </Paper>
    </Box>
  );
}