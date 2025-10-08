"use client";

import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Team, TeamFormValues } from "@/types/team";
import { teamFormSchema } from "@/lib/validations";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { nigerianBanks } from "@/lib/mock-data";
import { colors } from "@/lib/colors";
import {
  ValidatedInputField,
  SelectField,
  TextareaField,
} from "./team-form-components";

interface TeamFormProps {
  team?: Team;
  onSubmit: (data: TeamFormValues) => Promise<void>;
  onCancel: () => void;
  loading?: boolean;
}

const managers = [
  "John Doe",
  "Jane Smith",
  "Mike Johnson",
  "Sarah Wilson",
  "David Brown",
  "Emily Davis",
];

export function TeamForm({ team, onSubmit, onCancel, loading }: TeamFormProps) {
  const form = useForm<TeamFormValues>({
    resolver: zodResolver(teamFormSchema),
    defaultValues: team
      ? {
          name: team.name,
          description: team.description,
          code: team.code,
          email: team.email,
          entity: team.entity,
          manager: team.manager,
          status: team.status,
        }
      : {
          name: "",
          description: "",
          code: "",
          email: "",
          entity: "",
          manager: "",
          status: "Active",
        },
    mode: "onChange",
  });

  const nameValue = useWatch({ control: form.control, name: "name" });
  const codeValue = useWatch({ control: form.control, name: "code" });
  const emailValue = useWatch({ control: form.control, name: "email" });

  const isNameValid = Boolean(
    nameValue && nameValue.length >= 1 && nameValue.length <= 100
  );
  const isCodeValid = Boolean(
    codeValue && codeValue.length >= 3 && codeValue.length <= 5
  );
  const isEmailValid = Boolean(
    emailValue && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)
  );

  const hasFormChanges = team
    ? Object.keys(form.formState.dirtyFields).length > 0
    : true;
  const isFormValid = form.formState.isValid && hasFormChanges;

  const handleSubmit = async (data: TeamFormValues) => {
    try {
      await onSubmit(data);
    } catch (error) {}
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(handleSubmit)}
        className="space-y-4 sm:space-y-6"
      >
        <SelectField
          control={form.control}
          name="entity"
          label="Entity"
          placeholder="Select entity"
          options={nigerianBanks}
        />

        <ValidatedInputField
          control={form.control}
          name="name"
          label="Team Name"
          placeholder="Enter team name"
          isValid={isNameValid}
        />

        <ValidatedInputField
          control={form.control}
          name="code"
          label="Code"
          placeholder="Enter team code"
          isValid={isCodeValid}
          description="Min.: 3 and Max.: 5 characters"
        />

        <TextareaField
          control={form.control}
          name="description"
          label="Description"
          placeholder="Enter team description"
        />

        <ValidatedInputField
          control={form.control}
          name="email"
          label="Team Email Address"
          placeholder="Enter team email"
          isValid={isEmailValid}
          type="email"
          description="Everyone in this Team receives an email whenever a message is sent to this email address."
        />

        <SelectField
          control={form.control}
          name="manager"
          label="Team Manager"
          placeholder="Select manager"
          options={managers}
        />

        <div className="flex flex-col sm:flex-row justify-end space-y-3 sm:space-y-0 sm:space-x-4 pt-4 sm:pt-6 border-t border-gray-200">
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
            disabled={loading}
            className="border-gray-300 text-gray-700 hover:bg-gray-50 order-2 sm:order-1"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={loading || !isFormValid}
            style={{ backgroundColor: colors.primary.blue }}
            className="hover:bg-[#1348C4] text-white disabled:bg-gray-300 disabled:cursor-not-allowed order-1 sm:order-2"
          >
            {loading ? "Saving..." : team ? "Update Team" : "Create Team"}
          </Button>
        </div>
      </form>
    </Form>
  );
}
