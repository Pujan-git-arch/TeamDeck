
import { Grid } from '@mui/material';

import ProjectCard from './ProjectCard';
import type { ProjectItem } from '../types/project';

type ProjectGridProps = {
  projects: ProjectItem[];
};

export default function ProjectGrid({ projects }: ProjectGridProps) {
  return (
    <Grid container spacing={2} sx={{ boxSizing:'border-box',
        p:2}}  >
      {projects.map((project) => (
        <Grid
          key={project.id}
          size={{ xs: 12, sm: 6, lg: 4 }}
        >
          <ProjectCard project={project} />
        </Grid>
      ))}
    </Grid>
  );
}
