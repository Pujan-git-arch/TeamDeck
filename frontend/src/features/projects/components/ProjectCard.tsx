import {
  Avatar,
  AvatarGroup,
  Box,
  Card,
  CardContent,
  CardMedia,
  LinearProgress,
  Typography,
} from '@mui/material';

import type { ProjectItem } from '../types/project';


type ProjectCardProps = {
  project: ProjectItem;
};

export default function ProjectCard({ project }: ProjectCardProps) {
  const progress =
    project.totalTasks > 0
      ? (project.completedTasks / project.totalTasks) * 100
      : 0;

    return (

        <Card
            variant='outlined'
            sx={{
                width: '100%',
                height: '100%',
                borderRadius:3,
                overflow:'hidden'
            }}
        >
            <CardMedia 
                component="img"
                image={project.coverImage}
                alt={`${project.name} cover`}
                sx={{
                    height:90,
                    objectFit: 'cover'
                }}
            
            />
            <CardContent>
                <Typography variant="subtitle1" fontWeight={600}>
                    {project.name}
                </Typography>

                <LinearProgress
                    variant="determinate"
                    value={progress}
                    sx={{
                        height: 6,
                        borderRadius: 5,
                        mt: 1,
                    }}
                />
                <Box
                    display="flex"
                    justifyContent="space-between"
                    alignItems="center"
                    gap={1}
                    mt={1.5}
                    >
                    <Typography variant="caption" color="text.secondary">
                        {project.completedTasks} of {project.totalTasks} tasks
                    </Typography>

                    <AvatarGroup
                        max={4}
                        sx={{
                        '& .MuiAvatar-root': {
                            width: 26,
                            height: 26,
                            fontSize: 11,
                        },
                        }}
                    >
                        {project.members.map((member) => (
                        <Avatar
                            key={member.id}
                            src={member.avatar}
                            alt={member.name}
                        >
                            {member.name.charAt(0).toUpperCase()}
                        </Avatar>
                        ))}
                    </AvatarGroup>
                </Box>



            </CardContent>
                

        </Card>


    )

}