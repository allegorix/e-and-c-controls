export interface ProjectItem {
  id: string;
  client: string;
  scope: string;
  costInLakhs: number;
}

export interface ExpertiseItem {
  id: string;
  title: string;
  iconName: string;
}

export interface InfrastructureItem {
  id: string;
  name: string;
  iconName: string;
}
