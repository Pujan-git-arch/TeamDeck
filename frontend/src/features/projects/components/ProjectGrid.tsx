
import { Box, useMediaQuery } from '@mui/material';

import ProjectCard from './ProjectCard';

import DashboardPagination from '../../dashboard/components/shared/shared/DashboardPagination';
import useDashboardPagination from '../../dashboard/hooks/useDashboardPagination';

import type { ProjectItem } from '../types/project';

type ProjectGridProps = {
  projects: ProjectItem[];
};

export default function ProjectGrid({ projects }: ProjectGridProps) {
  const isDesktop = useMediaQuery('(min-width: 1025px)');

  const isTablet = useMediaQuery(
    '(min-width: 600px) and (max-width: 1024.95px)',
  );

  const projectsPerPage = isDesktop ? 3 : isTablet ? 4 : 1;

  const {
    currentPage,
    totalPages,
    visibleItems,
    emptySlots,
    handlePrevious,
    handleNext,
  } = useDashboardPagination({
    items: projects,
    itemsPerPage: projectsPerPage,
  });

  return (
    <Box sx={{ p: 2 }}>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, minmax(0, 1fr))',
          },
          '@media (min-width: 1025px)': {
            gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
          },
          gap: 2,
          alignItems: 'stretch',
        }}
      >
        {visibleItems.map((project) => (
          <Box key={project.id} sx={{ minWidth: 0 }}>
            <ProjectCard project={project} />
          </Box>
        ))}

        {Array.from({ length: emptySlots }).map((_, index) => (
          <Box
            key={`empty-${currentPage}-${index}`}
            sx={{
              minWidth: 0,
              visibility: 'hidden',
              pointerEvents: 'none',
            }}
            aria-hidden="true"
          >
            <ProjectCard project={projects[0]} />
          </Box>
        ))}
      </Box>

      <DashboardPagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPrevious={handlePrevious}
        onNext={handleNext}
      />
    </Box>
  );
}
