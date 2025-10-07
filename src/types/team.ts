  export interface Team {
    id: string;
    name: string;
    description: string;
    code: string;
    email: string;
    entity: string;
    manager: string;
    status: 'Active' | 'Inactive';
    createdAt: Date;
    updatedAt: Date;
  }
  
  export type TeamFormValues = Omit<Team, 'id' | 'createdAt' | 'updatedAt'>;
  
  export interface TeamsFilter {
    search: string;
    status: string;
  }
  
  export interface TeamsPagination {
    page: number;
    limit: number;
    total: number;
  }