import { render, screen, fireEvent } from '@testing-library/react';
import { TeamsTable } from '../teams-table';
import { Team } from '@/types/team';

const mockTeams: Team[] = [
  {
    id: '1',
    name: 'Engineering Team',
    description: 'Handles product development',
    code: 'ENG',
    email: 'eng@company.com',
    entity: 'Engineering',
    manager: 'John Doe',
    status: 'Active',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

const mockOnEdit = jest.fn();
const mockOnDelete = jest.fn();
const mockOnCreate = jest.fn();

describe('TeamsTable', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders teams data correctly', () => {
    render(
      <TeamsTable
        teams={mockTeams}
        onEdit={mockOnEdit}
        onDelete={mockOnDelete}
        onCreate={mockOnCreate}
      />
    );

    expect(screen.getByText('Engineering Team')).toBeInTheDocument();
    expect(screen.getByText('ENG')).toBeInTheDocument();
    expect(screen.getByText('Handles product development')).toBeInTheDocument();
    expect(screen.getByText('eng@company.com')).toBeInTheDocument();
    expect(screen.getByText('Engineering')).toBeInTheDocument();
    expect(screen.getByText('John Doe')).toBeInTheDocument();
  });

  it('calls onEdit when edit button is clicked', () => {
    render(
      <TeamsTable
        teams={mockTeams}
        onEdit={mockOnEdit}
        onDelete={mockOnDelete}
        onCreate={mockOnCreate}
      />
    );

    const teamRow = screen.getByText('Engineering Team').closest('tr');
    if (teamRow) {
      fireEvent.click(teamRow);
    }

    const editButton = screen.getByText('Edit');
    fireEvent.click(editButton);

    expect(mockOnEdit).toHaveBeenCalledWith(mockTeams[0]);
  });

  it('calls onDelete when delete button is clicked', () => {
    render(
      <TeamsTable
        teams={mockTeams}
        onEdit={mockOnEdit}
        onDelete={mockOnDelete}
        onCreate={mockOnCreate}
      />
    );

    const teamRow = screen.getByText('Engineering Team').closest('tr');
    if (teamRow) {
      fireEvent.click(teamRow);
    }

    const deleteButton = screen.getByText('Delete');
    fireEvent.click(deleteButton);

    expect(mockOnDelete).toHaveBeenCalledWith(mockTeams[0]);
  });

  it('calls onCreate when create button is clicked', () => {
    render(
      <TeamsTable
        teams={mockTeams}
        onEdit={mockOnEdit}
        onDelete={mockOnDelete}
        onCreate={mockOnCreate}
      />
    );

    const createButton = screen.getByText('Create New Team');
    fireEvent.click(createButton);

    expect(mockOnCreate).toHaveBeenCalled();
  });

  it('shows loading state when loading prop is true', () => {
    render(
      <TeamsTable
        teams={mockTeams}
        onEdit={mockOnEdit}
        onDelete={mockOnDelete}
        onCreate={mockOnCreate}
        loading={true}
      />
    );

    expect(screen.getByText('Loading teams...')).toBeInTheDocument();
  });

  it('shows no teams found when there are no teams', () => {
    render(
      <TeamsTable
        teams={[]}
        onEdit={mockOnEdit}
        onDelete={mockOnDelete}
        onCreate={mockOnCreate}
      />
    );

    expect(screen.getByText('No teams found.')).toBeInTheDocument();
  });

  it('filters teams based on search input', () => {
    render(
      <TeamsTable
        teams={mockTeams}
        onEdit={mockOnEdit}
        onDelete={mockOnDelete}
        onCreate={mockOnCreate}
      />
    );

    const searchInput = screen.getByPlaceholderText('Search by team name or code');
    fireEvent.change(searchInput, { target: { value: 'Engineering' } });

    expect(screen.getByText('Engineering Team')).toBeInTheDocument();
  });

  it('handles checkbox selection', () => {
    render(
      <TeamsTable
        teams={mockTeams}
        onEdit={mockOnEdit}
        onDelete={mockOnDelete}
        onCreate={mockOnCreate}
      />
    );

    const checkbox = screen.getByRole('checkbox');
    fireEvent.click(checkbox);

    const teamRow = screen.getByText('Engineering Team').closest('tr');
    expect(teamRow).toHaveClass('bg-blue-50');
  });
});