import {Box, Card, CardContent, Typography} from '@mui/material';
import  type  {ReactNode } from 'react';
type StatCardProps = {
    title: string;
    value: string | number;
    helperText?: string;
    icon?: ReactNode;
};

export default function StatCard({
    title,
    value,
    helperText,
    icon,
}: StatCardProps){
    return(
        <Card variant='outlined' sx={{height: '100%', width: '100%', display: 'flex', flexDirection:'column' , borderRadius:5}}>
            <CardContent sx={{
                flexGrow:1,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
            }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Typography variant='body2' sx={{}}>
                        {title}

                    </Typography>

                    {icon && (
                        <Box color="primary.main">
                            {icon}
                        </Box>
                        )}


                </Box>

                    <Typography variant='h3' fontWeight={700} sx={{textAlign:'center', mt:1}} >
                        {value}
                    </Typography>

                    <Box>



                    {helperText && (

                    <Typography variant='caption' color='text.secondary' sx={{mt:1, display: 'block'}}>

                        {helperText}

                    </Typography>

                    )}


                    </Box>



            </CardContent>
        </Card>
    )
}
