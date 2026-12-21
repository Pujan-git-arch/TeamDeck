
export type ProjectMember = {
  id: string;
  name: string;
  avatar?: string;
};

export type ProjectItem = {
  id: string;
  name: string;
  coverImage: string;
  completedTasks: number;
  totalTasks: number;
  members: ProjectMember[];
};
