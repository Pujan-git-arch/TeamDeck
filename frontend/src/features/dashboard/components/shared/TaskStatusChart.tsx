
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
    <Card
      variant="outlined"
      sx={{
        borderRadius: 3,
        minWidth: 0,
        width: '100%',
        flex: { xs: '0 0 auto', lg: '1 1 0%' },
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
        <Typography variant="h6" fontWeight={600}>
          Task Status
        </Typography>

        {/* Chart and Legend */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: {
              xs: 'column',
              xl: 'row',
            },
            alignItems: 'center',
            justifyContent: 'center',
            gap: 2,
            mt: 2,
            width: '100%',
            minWidth: 0,
          }}
        >
          {/* Pie Chart */}
          <Box
            sx={{
              width: 200,
              height: 200,
              flexShrink: 0,
            }}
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
          </Box>

          {/* Legend */}
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              gap: 1.5,
              width: {
                xs: '100%',
                lg: '100%',
                xl: 'auto',
              },
              flex: '1 1 120px',
              minWidth: 0,
            }}
          >
            {data.map((item) => (
              <Box
                key={item.label}
                display="flex"
                alignItems="center"
                justifyContent="space-between"
                gap={1}
                sx={{ width: '100%' }}
              >
                <Box
                  display="flex"
                  alignItems="center"
                  gap={1}
                  sx={{ minWidth: 0 }}
                >
                  <Box
                    sx={{
                      width: 10,
                      height: 10,
                      borderRadius: '50%',
                      bgcolor: item.color,
                      flexShrink: 0,
                    }}
                  />

                  <Typography variant="body2" noWrap>
                    {item.label}
                  </Typography>
                </Box>

                <Typography
                  variant="body2"
                  fontWeight={600}
                  sx={{ flexShrink: 0 }}
                >
                  {item.value}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>

        {/* Total Tasks Caption */}
        <Typography
          variant="caption"
          color="text.secondary"
          textAlign="center"
          display="block"
          sx={{ mt: 2, width: '100%' }}
        >
          {total} total tasks
        </Typography>
      </CardContent>
    </Card>
  );
}
