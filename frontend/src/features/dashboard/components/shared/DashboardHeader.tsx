
import { Box, Typography } from '@mui/material';

type DashboardHeaderProps = {
  title: string;
  description: string;
};

export default function DashboardHeader({
  title,
  description,
}: DashboardHeaderProps) {
  return (
    <Box  >
      <Typography variant="h4" fontWeight={700} sx={{mb:3}} >
        {title}
      </Typography>

        <Typography variant='h6' fontWeight="bold">QuickReview,</Typography>


      <Typography variant="body2" color="text.secondary">
        {description}
      </Typography>
    </Box>
  );
}
