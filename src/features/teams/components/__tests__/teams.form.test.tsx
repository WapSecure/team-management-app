import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { TeamForm } from '../team-form';
import { Team } from '@/types/team';

const mockOnSubmit = jest.fn();
const mockOnCancel = jest.fn();

const mockTeam: Team = {
  id: '1',
  name: 'Engineering Team',
  description: 'Handles product development',
  code: 'ENG',
  email: 'eng@company.com',
  entity: 'Access Bank Nigeria',
  manager: 'John Doe',
  status: 'Active',
  createdAt: new Date(),
  updatedAt: new Date(),
};

describe('TeamForm', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders create form with empty fields', () => {
    render(
      <TeamForm
        onSubmit={mockOnSubmit}
        onCancel={mockOnCancel}
      />
    );

    expect(screen.getByLabelText(/team name/i)).toHaveValue('');
    expect(screen.getByLabelText(/code/i)).toHaveValue('');
    expect(screen.getByLabelText(/description/i)).toHaveValue('');
    expect(screen.getByLabelText(/team email address/i)).toHaveValue('');
    expect(screen.getByText('Create Team')).toBeInTheDocument();
  });

  it('renders edit form with team data', () => {
    render(
      <TeamForm
        team={mockTeam}
        onSubmit={mockOnSubmit}
        onCancel={mockOnCancel}
      />
    );

    expect(screen.getByLabelText(/team name/i)).toHaveValue('Engineering Team');
    expect(screen.getByLabelText(/code/i)).toHaveValue('ENG');
    expect(screen.getByLabelText(/description/i)).toHaveValue('Handles product development');
    expect(screen.getByLabelText(/team email address/i)).toHaveValue('eng@company.com');
    expect(screen.getByText('Update Team')).toBeInTheDocument();
  });

  it('calls onSubmit with form data when form is valid', async () => {
    render(
      <TeamForm
        onSubmit={mockOnSubmit}
        onCancel={mockOnCancel}
      />
    );

    fireEvent.change(screen.getByLabelText(/entity/i), { target: { value: 'Access Bank Nigeria' } });
    fireEvent.change(screen.getByLabelText(/team name/i), { target: { value: 'New Team' } });
    fireEvent.change(screen.getByLabelText(/code/i), { target: { value: 'NEW' } });
    fireEvent.change(screen.getByLabelText(/description/i), { target: { value: 'New team description' } });
    fireEvent.change(screen.getByLabelText(/team email address/i), { target: { value: 'new@company.com' } });
    fireEvent.change(screen.getByLabelText(/team manager/i), { target: { value: 'John Doe' } });

    const submitButton = screen.getByText('Create Team');
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(mockOnSubmit).toHaveBeenCalledWith({
        name: 'New Team',
        description: 'New team description',
        code: 'NEW',
        email: 'new@company.com',
        entity: 'Access Bank Nigeria',
        manager: 'John Doe',
        status: 'Active',
      });
    });
  });

  it('calls onCancel when cancel button is clicked', () => {
    render(
      <TeamForm
        onSubmit={mockOnSubmit}
        onCancel={mockOnCancel}
      />
    );

    const cancelButton = screen.getByText('Cancel');
    fireEvent.click(cancelButton);

    expect(mockOnCancel).toHaveBeenCalled();
  });

  it('disables submit button when form is invalid', () => {
    render(
      <TeamForm
        onSubmit={mockOnSubmit}
        onCancel={mockOnCancel}
      />
    );

    const submitButton = screen.getByText('Create Team');
    expect(submitButton).toBeDisabled();
  });

  it('enables submit button when form is valid', () => {
    render(
      <TeamForm
        onSubmit={mockOnSubmit}
        onCancel={mockOnCancel}
      />
    );

    fireEvent.change(screen.getByLabelText(/entity/i), { target: { value: 'Access Bank Nigeria' } });
    fireEvent.change(screen.getByLabelText(/team name/i), { target: { value: 'New Team' } });
    fireEvent.change(screen.getByLabelText(/code/i), { target: { value: 'NEW' } });
    fireEvent.change(screen.getByLabelText(/description/i), { target: { value: 'New team description' } });
    fireEvent.change(screen.getByLabelText(/team email address/i), { target: { value: 'new@company.com' } });
    fireEvent.change(screen.getByLabelText(/team manager/i), { target: { value: 'John Doe' } });

    const submitButton = screen.getByText('Create Team');
    expect(submitButton).not.toBeDisabled();
  });

  it('shows validation icons for valid fields', () => {
    render(
      <TeamForm
        onSubmit={mockOnSubmit}
        onCancel={mockOnCancel}
      />
    );

    fireEvent.change(screen.getByLabelText(/team name/i), { target: { value: 'Valid Team Name' } });
    fireEvent.change(screen.getByLabelText(/code/i), { target: { value: 'CODE' } });
    fireEvent.change(screen.getByLabelText(/team email address/i), { target: { value: 'valid@email.com' } });


    const greenTickIcons = document.querySelectorAll('[data-testid="green-tick"]');
    expect(greenTickIcons.length).toBeGreaterThan(0);
  });

  it('shows loading state when loading prop is true', () => {
    render(
      <TeamForm
        onSubmit={mockOnSubmit}
        onCancel={mockOnCancel}
        loading={true}
      />
    );

    expect(screen.getByText('Saving...')).toBeInTheDocument();
    expect(screen.getByText('Cancel')).toBeDisabled();
  });

  it('validates email format', () => {
    render(
      <TeamForm
        onSubmit={mockOnSubmit}
        onCancel={mockOnCancel}
      />
    );

    const emailInput = screen.getByLabelText(/team email address/i);
    
    fireEvent.change(emailInput, { target: { value: 'invalid-email' } });
    expect(screen.getByText('Create Team')).toBeDisabled();

    fireEvent.change(emailInput, { target: { value: 'valid@email.com' } });
    expect(screen.getByText('Create Team')).toBeDisabled();
  });

  it('validates code length', () => {
    render(
      <TeamForm
        onSubmit={mockOnSubmit}
        onCancel={mockOnCancel}
      />
    );

    const codeInput = screen.getByLabelText(/code/i);
    
    fireEvent.change(codeInput, { target: { value: 'AB' } });
    expect(screen.getByText('Create Team')).toBeDisabled();

    fireEvent.change(codeInput, { target: { value: 'ABC' } });
    expect(screen.getByText('Create Team')).toBeDisabled();
  });
});