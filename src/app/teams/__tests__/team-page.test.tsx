import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import TeamsManagementPage from '@/app/teams/page';
import { useTeamsStore } from '@/stores/teams-store';
import { Team } from '@/types/team';

// Mock dependencies
jest.mock('@/stores/teams-store');
jest.mock('@/features/teams/components/teams-table');
jest.mock('@/features/teams/components/team-form');
jest.mock('@/components/ui/dialog');
jest.mock('@/components/ui/confirmation-modal');
jest.mock('@/components/ui/success-modal');

const mockUseTeamsStore = useTeamsStore as jest.MockedFunction<typeof useTeamsStore>;

// Test data
const mockTeams: Team[] = [
  {
    id: '1', name: 'Engineering Team', description: 'Handles product development',
    code: 'ENG', email: 'eng@company.com', entity: 'Engineering', manager: 'John Doe',
    status: 'Active', createdAt: new Date(), updatedAt: new Date(),
  },
  {
    id: '2', name: 'Marketing Team', description: 'Handles marketing campaigns',
    code: 'MKT', email: 'marketing@company.com', entity: 'Marketing', manager: 'Jane Smith',
    status: 'Active', createdAt: new Date(), updatedAt: new Date(),
  },
];

const mockStore = {
  teams: mockTeams, loading: false, error: null,
  getTeams: jest.fn(), createTeam: jest.fn(), updateTeam: jest.fn(), deleteTeam: jest.fn(),
};

const setup = (overrides = {}) => {
  mockUseTeamsStore.mockReturnValue({ ...mockStore, ...overrides });
  return render(<TeamsManagementPage />);
};

const openCreateForm = () => fireEvent.click(screen.getByText('Create New Team'));
const openEditForm = () => fireEvent.click(screen.getByLabelText(`Edit ${mockTeams[0].name}`));
const openDeleteDialog = () => fireEvent.click(screen.getByLabelText(`Delete ${mockTeams[0].name}`));

describe('TeamsManagementPage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockUseTeamsStore.mockReturnValue(mockStore);
  });

  describe('Initialization', () => {
    it('renders teams table and fetches data', () => {
      setup();
      expect(screen.getByText('Teams')).toBeInTheDocument();
      expect(mockStore.getTeams).toHaveBeenCalled();
    });

    it('shows loading state', () => {
      setup({ loading: true, teams: [] });
      expect(screen.getByText('Loading teams...')).toBeInTheDocument();
    });

    it('displays global error', () => {
      setup({ error: 'Failed to fetch teams' });
      expect(screen.getByText('Failed to fetch teams')).toBeInTheDocument();
    });
  });

  describe('Form Operations', () => {
    it('opens and closes forms correctly', () => {
      setup();
      
      openCreateForm();
      expect(screen.getByText('New Team')).toBeInTheDocument();
      
      fireEvent.click(screen.getByText('Cancel'));
      expect(screen.queryByText('New Team')).not.toBeInTheDocument();

      openEditForm();
      expect(screen.getByText('Edit Team')).toBeInTheDocument();
    });

    it('resets form state when closed', () => {
      setup();
      
      openEditForm();
      fireEvent.click(screen.getByText('Cancel'));
      openCreateForm();
      
      expect(screen.getByLabelText(/team name/i)).toHaveValue('');
    });
  });

  describe('Team Creation', () => {
    const mockTeamData = {
      name: 'New Team', description: 'New team description', code: 'NEW',
      email: 'new@company.com', entity: 'Engineering', manager: 'John Doe', status: 'Active' as const,
    };

    it('creates team successfully', async () => {
      mockStore.createTeam.mockResolvedValueOnce(undefined);
      setup();

      openCreateForm();
      fireEvent.click(screen.getByText('Create Team'));
      fireEvent.click(screen.getByText('Yes, Create'));

      await waitFor(() => {
        expect(mockStore.createTeam).toHaveBeenCalled();
        expect(screen.getByText('Team Created')).toBeInTheDocument();
      });
    });

    it('handles creation errors', async () => {
      mockStore.createTeam.mockRejectedValueOnce(new Error('Creation failed'));
      setup();

      openCreateForm();
      fireEvent.click(screen.getByText('Create Team'));
      fireEvent.click(screen.getByText('Yes, Create'));

      await waitFor(() => {
        expect(screen.getByText('Creation failed')).toBeInTheDocument();
      });
    });
  });

  describe('Team Update', () => {
    it('updates team successfully', async () => {
      mockStore.updateTeam.mockResolvedValueOnce(undefined);
      setup();

      openEditForm();
      fireEvent.click(screen.getByText('Update Team'));
      fireEvent.click(screen.getByText('Yes, Update'));

      await waitFor(() => {
        expect(mockStore.updateTeam).toHaveBeenCalledWith('1', expect.any(Object));
        expect(screen.getByText('Team Updated')).toBeInTheDocument();
      });
    });

    it('handles update errors', async () => {
      mockStore.updateTeam.mockRejectedValueOnce(new Error('Update failed'));
      setup();

      openEditForm();
      fireEvent.click(screen.getByText('Update Team'));
      fireEvent.click(screen.getByText('Yes, Update'));

      await waitFor(() => {
        expect(screen.getByText('Update failed')).toBeInTheDocument();
      });
    });
  });

  describe('Team Deletion', () => {
    it('deletes team successfully', async () => {
      mockStore.deleteTeam.mockResolvedValueOnce(undefined);
      setup();

      openDeleteDialog();
      fireEvent.click(screen.getByText('Delete'));

      await waitFor(() => {
        expect(mockStore.deleteTeam).toHaveBeenCalledWith('1');
        expect(screen.getByText('Team Deleted')).toBeInTheDocument();
      });
    });

    it('handles deletion errors', async () => {
      mockStore.deleteTeam.mockRejectedValueOnce(new Error('Deletion failed'));
      setup();

      openDeleteDialog();
      fireEvent.click(screen.getByText('Delete'));

      await waitFor(() => {
        expect(screen.getByText('Deletion failed')).toBeInTheDocument();
      });
    });

    it('cancels deletion', () => {
      setup();
      
      openDeleteDialog();
      fireEvent.click(screen.getByText('Cancel'));
      
      expect(screen.queryByText('Delete Team')).not.toBeInTheDocument();
    });
  });

  describe('Modal Interactions', () => {
    it('cancels confirmation modal', () => {
      setup();
      
      openCreateForm();
      fireEvent.click(screen.getByText('Create Team'));
      fireEvent.click(screen.getByText('Cancel'));
      
      expect(screen.getByText('New Team')).toBeInTheDocument();
    });

    it('clears errors when reopening form', () => {
      mockStore.createTeam.mockRejectedValueOnce(new Error('Initial error'));
      setup();

      openCreateForm();
      fireEvent.click(screen.getByText('Create Team'));
      fireEvent.click(screen.getByText('Yes, Create'));
      fireEvent.click(screen.getByText('Cancel'));
      openCreateForm();

      expect(screen.queryByText('Initial error')).not.toBeInTheDocument();
    });
  });
});