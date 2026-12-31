import api from "@/lib/api";

export type Slide = { image: string; title: string; description: string };

export type Project = {
  slug: string;
  title: string;
  image: string;
  description: string;
  genre: string[];
  github?: string;
  web?: string;
  owner: { name: string; avatar: string };
  slides: Slide[];
  status: string;
};

type ProjectApiItem = {
  project_id: number;
  title: string;
  logo: string;
  cover: string;
  description: string;
  images: string[];
  status: string;
  categories: string[];
  preview: string[];
  githubUrl?: string;
  webUrl?: string;
};

type ProjectApiResponse = {
  success: boolean;
  message: string;
  data: ProjectApiItem[];
};

function mapProject(item: ProjectApiItem): Project {
  return {
    slug: String(item.project_id),
    title: item.title,
    image: item.cover,
    description: item.description,
    genre: item.categories ?? [],
    github: item.githubUrl,
    web: item.webUrl,
    status: item.status,
    owner: { name: item.title, avatar: item.logo },
    slides: (item.images ?? []).map((image, index) => ({
      image,
      title: item.title,
      description: item.preview?.[index] ?? "",
    })),
  };
}

export async function getProjects(): Promise<Project[]> {
  const response = await api.get<ProjectApiResponse>("/project/");
  return (response.data.data ?? []).map(mapProject);
}

export async function getProjectBySlug(slug: string): Promise<Project | undefined> {
  const projects = await getProjects();
  return projects.find((project) => project.slug === slug);
}
