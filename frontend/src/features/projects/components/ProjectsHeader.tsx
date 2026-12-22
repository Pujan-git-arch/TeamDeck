
import { Box, Typography, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';

export default function ProjectsHeader() {
  const navigate = useNavigate();

  return (
    <Box
      display="flex"
      alignItems="center"
      justifyContent="space-between"
      sx={{ px: 2, pt: 2 }}
    >
      <Typography variant="h6" fontWeight={600}>
        Projects
      </Typography>

      <Button
        variant="text"
        size="small"
        onClick={() => navigate('/projects')}
        sx={{
          textTransform: 'none',
          fontWeight: 600,
        }}
      >
        Show More
      </Button>
    </Box>
  );
}
