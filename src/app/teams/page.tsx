"use client";

import { useEffect, useState, useCallback, useMemo } from "react";
import { Team, TeamFormValues } from "@/types/team";
import { useTeamsStore } from "@/stores/teams-store";
import { TeamsTable } from "@/features/teams/components/teams-table";
import { TeamForm } from "@/features/teams/components/team-form";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { ConfirmationModal } from "@/components/ui/confirmation-modal";
import { SuccessModal } from "@/components/ui/success-modal";
import { AlertCircle } from "lucide-react";
import CreateTeamComponent from "@/assets/icons/components/create-team-icon-component";
import DeleteIconComponent from "@/assets/icons/components/delete-icon-component";
import GreenTickComponent from "@/assets/icons/components/greentick-icon-component";
import CloseComponent from "@/assets/icons/components/close-icon-component";

export default function TeamsManagementPage() {
  const {
    teams,
    loading,
    error,
    getTeams,
    createTeam,
    updateTeam,
    deleteTeam,
  } = useTeamsStore();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isConfirmDialogOpen, setIsConfirmDialogOpen] = useState(false);
  const [isSuccessDialogOpen, setIsSuccessDialogOpen] = useState(false);
  const [selectedTeam, setSelectedTeam] = useState<Team | null>(null);
  const [pendingTeamData, setPendingTeamData] = useState<TeamFormValues | null>(
    null
  );
  const [formError, setFormError] = useState<string | null>(null);
  const [actionType, setActionType] = useState<"create" | "update" | "delete">(
    "create"
  );

  const isLoading = useMemo(
    () => loading && teams.length === 0,
    [loading, teams.length]
  );

  useEffect(() => {
    getTeams();
  }, [getTeams]);

  const handleCreateTeam = useCallback(
    async (data: TeamFormValues) => {
      setFormError(null);
      try {
        await createTeam(data);
        setIsFormOpen(false);
        setIsConfirmDialogOpen(false);
        setIsSuccessDialogOpen(true);
        setPendingTeamData(null);
      } catch (error) {
        setFormError((error as Error).message);
      }
    },
    [createTeam]
  );

  const handleUpdateTeam = useCallback(
    async (data: TeamFormValues) => {
      setFormError(null);
      if (!selectedTeam) return;

      try {
        await updateTeam(selectedTeam.id, data);
        setIsFormOpen(false);
        setIsConfirmDialogOpen(false);
        setIsSuccessDialogOpen(true);
        setSelectedTeam(null);
        setPendingTeamData(null);
      } catch (error) {
        setFormError((error as Error).message);
      }
    },
    [selectedTeam, updateTeam]
  );

  const handleDeleteTeam = useCallback(async () => {
    if (!selectedTeam) return;

    try {
      await deleteTeam(selectedTeam.id);
      setIsDeleteDialogOpen(false);
      setIsSuccessDialogOpen(true);
      setSelectedTeam(null);
    } catch (error) {
      setFormError((error as Error).message);
    }
  }, [selectedTeam, deleteTeam]);

  const openCreateForm = useCallback(() => {
    setSelectedTeam(null);
    setIsFormOpen(true);
    setFormError(null);
    setActionType("create");
  }, []);

  const openEditForm = useCallback((team: Team) => {
    setSelectedTeam(team);
    setIsFormOpen(true);
    setFormError(null);
    setActionType("update");
  }, []);

  const openDeleteDialog = useCallback((team: Team) => {
    setSelectedTeam(team);
    setIsDeleteDialogOpen(true);
    setActionType("delete");
  }, []);

  const handleFormSubmit = useCallback(async (data: TeamFormValues) => {
    setPendingTeamData(data);
    setIsConfirmDialogOpen(true);
  }, []);

  const confirmAction = useCallback(async () => {
    if (!pendingTeamData) return;

    if (actionType === "create") {
      await handleCreateTeam(pendingTeamData);
    } else if (actionType === "update" && selectedTeam) {
      await handleUpdateTeam(pendingTeamData);
    }
  }, [
    pendingTeamData,
    actionType,
    selectedTeam,
    handleCreateTeam,
    handleUpdateTeam,
  ]);

  const closeForm = useCallback(() => {
    setIsFormOpen(false);
    setSelectedTeam(null);
    setFormError(null);
    setPendingTeamData(null);
  }, []);

  const deleteModalConfig = useMemo(
    () => ({
      title: "Delete Team",
      description: "Are you sure you want to deactivate this team?",
      confirmText: "Delete",
      variant: "destructive" as const,
      icon: (
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center"
          style={{ backgroundColor: "#FCEBEB" }}
        >
          <DeleteIconComponent fillColor="#E43A39" />
        </div>
      ),
    }),
    []
  );

  const confirmModalConfig = useMemo(
    () => ({
      title: actionType === "create" ? "Create Team" : "Update Team",
      description: `Are you sure you want to ${
        actionType === "create" ? "create" : "update"
      } this team?`,
      confirmText: `Yes, ${actionType === "create" ? "Create" : "Update"}`,
      icon: <CreateTeamComponent />,
    }),
    [actionType]
  );

  const successModalConfig = useMemo(
    () => ({
      title:
        actionType === "delete"
          ? "Team Deleted"
          : actionType === "create"
          ? "Team Created"
          : "Team Updated",
      description:
        actionType === "delete"
          ? "You have deleted this team successfully."
          : actionType === "create"
          ? "You have created this team successfully."
          : "You have updated this team successfully.",
      icon: <GreenTickComponent />,
    }),
    [actionType]
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <TeamsTable
        teams={teams}
        onEdit={openEditForm}
        onDelete={openDeleteDialog}
        onCreate={openCreateForm}
        loading={isLoading}
      />

      <Dialog open={isFormOpen} onOpenChange={closeForm}>
        <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto mx-4">
          <DialogTitle className="sr-only">
            {selectedTeam ? "Edit Team" : "New Team"}
          </DialogTitle>

          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-gray-900">
              {selectedTeam ? "Edit Team" : "New Team"}
            </h2>
            <button
              onClick={closeForm}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <CloseComponent />
            </button>
          </div>

          {formError && (
            <div className="p-4 border border-red-200 bg-red-50 rounded-md flex items-center">
              <AlertCircle className="h-5 w-5 text-red-500 mr-2" />
              <span className="text-red-700">{formError}</span>
            </div>
          )}

          <TeamForm
            team={selectedTeam || undefined}
            onSubmit={handleFormSubmit}
            onCancel={closeForm}
            loading={loading}
          />
        </DialogContent>
      </Dialog>

      <ConfirmationModal
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
        {...deleteModalConfig}
        onConfirm={handleDeleteTeam}
      />

      <ConfirmationModal
        open={isConfirmDialogOpen}
        onOpenChange={setIsConfirmDialogOpen}
        {...confirmModalConfig}
        onConfirm={confirmAction}
      />

      <SuccessModal
        open={isSuccessDialogOpen}
        onOpenChange={setIsSuccessDialogOpen}
        {...successModalConfig}
      />

      {error && (
        <div className="fixed top-4 right-4 p-4 border border-red-200 bg-red-50 rounded-md flex items-center shadow-lg">
          <AlertCircle className="h-5 w-5 text-red-500 mr-2" />
          <span className="text-red-700">{error}</span>
        </div>
      )}
    </div>
  );
}
