import { create } from 'zustand';
import { Team, TeamFormValues } from '@/types/team';
import { mockTeams } from '@/lib/mock-data';

interface TeamsState {
  teams: Team[];
  loading: boolean;
  error: string | null;
  
  // CRUD Operations with simulated delay
  createTeam: (teamData: TeamFormValues) => Promise<void>;
  updateTeam: (id: string, teamData: TeamFormValues) => Promise<void>;
  deleteTeam: (id: string) => Promise<void>;
  getTeams: () => Promise<void>;
}

const simulateAPICall = async <T>(data: T, delay: number = 500): Promise<T> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Simulate random failures (10% chance)
      if (Math.random() < 0.1) {
        reject(new Error('Simulated API failure'));
      } else {
        resolve(data);
      }
    }, delay);
  });
};

export const useTeamsStore = create<TeamsState>((set, get) => ({
  teams: [],
  loading: false,
  error: null,

  getTeams: async () => {
    set({ loading: true, error: null });
    try {
      const teams = await simulateAPICall(mockTeams);
      set({ teams, loading: false });
    } catch (error) {
      set({ error: (error as Error).message, loading: false });
    }
  },

  createTeam: async (teamData: TeamFormValues) => {
    set({ loading: true, error: null });
    try {
      const newTeam: Team = {
        ...teamData,
        id: `team-${Date.now()}`,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      
      const updatedTeams = await simulateAPICall([newTeam, ...get().teams]);
      set({ teams: updatedTeams, loading: false });
    } catch (error) {
      set({ error: (error as Error).message, loading: false });
      throw error;
    }
  },

  updateTeam: async (id: string, teamData: TeamFormValues) => {
    set({ loading: true, error: null });
    try {
      const updatedTeams = get().teams.map(team =>
        team.id === id
          ? { ...team, ...teamData, updatedAt: new Date() }
          : team
      );
      
      const result = await simulateAPICall(updatedTeams);
      set({ teams: result, loading: false });
    } catch (error) {
      set({ error: (error as Error).message, loading: false });
      throw error;
    }
  },

  deleteTeam: async (id: string) => {
    set({ loading: true, error: null });
    try {
      const updatedTeams = get().teams.filter(team => team.id !== id);
      const result = await simulateAPICall(updatedTeams);
      set({ teams: result, loading: false });
    } catch (error) {
      set({ error: (error as Error).message, loading: false });
      throw error;
    }
  },
}));