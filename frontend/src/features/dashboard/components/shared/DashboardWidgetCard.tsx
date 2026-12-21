
import {
  Card,
  CardContent,
  Typography,
  Box,
} from '@mui/material';
import type { ReactNode } from 'react';
import type { SxProps,Theme } from '@mui/material';

type DashboardWidgetCardProps = {
  title: string;
  action?: ReactNode;
  children: ReactNode;
  sx?: SxProps<Theme>;
};

export default function DashboardWidgetCard({
  title,
  action,
  children,
  sx,
  
}: DashboardWidgetCardProps) {
  return (
    <Card
      variant="outlined"
      sx={{
        borderRadius: 3,
        height: 'auto',
        minWidth: 0,
        width: '100%',
        ...sx,
      }}
    >
      <CardContent
        sx={{
          minWidth: 0,
          '&:last-child': {
            pb: 2,
          },
        }}
      >
        {/* Widget Header */}
        <Box
          display="flex"
          alignItems="center"
          justifyContent="space-between"
          gap={1}
        >
          <Typography variant="h6" fontWeight={600}>
            {title}
          </Typography>

          {action && action}
        </Box>

        {/* Widget Content */}
        <Box sx={{ mt: 2, minWidth: 0 }}>
          {children}
        </Box>
      </CardContent>
    </Card>
  );
}
