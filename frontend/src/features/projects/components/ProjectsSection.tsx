
import { Box, Paper } from '@mui/material';

import ProjectsHeader from './ProjectsHeader';
import ProjectGrid from './ProjectGrid';

import type { ProjectItem } from '../types/project';

type ProjectsSectionProps = {
  projects: ProjectItem[];
};

export default function ProjectsSection({
  projects,
}: ProjectsSectionProps) {
  return (
    <Box component= {Paper}
        elevation={0}
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: 2.5,
        width: '100%',
        minWidth: 0, 
        borderRadius:3,
        border: '1px solid',
        borderColor: 'grey.200',
        bgcolor: 'background.paper',
        flex: '2 1 0%',


      }}
    >
      <ProjectsHeader />

      <ProjectGrid projects={projects} />
    </Box>
  );
}
