
import { Box, Card, CardContent, Typography } from '@mui/material';
import { PieChart } from '@mui/x-charts/PieChart';

export type TaskStatusItem = {
  label: string;
  value: number;
  color: string;
};

type TaskStatusChartProps = {
  data: TaskStatusItem[];
};

export default function TaskStatusChart({
  data,
}: TaskStatusChartProps) {
  const total = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <Card variant="outlined" sx={{ borderRadius: 3, height: '100%' }}>
      <CardContent>
        <Typography variant="h6" fontWeight={600}>
          Task Status
        </Typography>

        <Box
          display="flex"
          alignItems="center"
          justifyContent="space-around"
          flexWrap="wrap"
          gap={2}
          mt={2}
        >
          <PieChart
            series={[
              {
                innerRadius: 55,
                outerRadius: 90,
                data,
                arcLabel: 'value',
              },
            ]}
            width={200}
            height={200}
            hideLegend
          />

          <Box display="flex" flexDirection="column" gap={1.5}>
            {data.map((item) => (
              <Box
                key={item.label}
                display="flex"
                alignItems="center"
                justifyContent="space-between"
                gap={3}
              >
                <Box display="flex" alignItems="center" gap={1}>
                  <Box
                    sx={{
                      width: 10,
                      height: 10,
                      borderRadius: '50%',
                      bgcolor: item.color,
                    }}
                  />

                  <Typography variant="body2">
                    {item.label}
                  </Typography>
                </Box>

                <Typography variant="body2" fontWeight={600}>
                  {item.value}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>

        <Typography
          variant="caption"
          color="text.secondary"
          textAlign="center"
          display="block"
          sx={{mt:1}}
        >
          {total} total tasks
        </Typography>
      </CardContent>
    </Card>
  );
}
