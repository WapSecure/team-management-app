"use client";

import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Team, TeamFormValues } from "@/types/team";
import { teamFormSchema } from "@/lib/validations";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import GrayTickComponent from "@/assets/icons/components/graytick-icon-component";
import GreenTickComponent from "@/assets/icons/components/greentick-icon-component";
import { colors } from "@/lib/colors";
import { nigerianBanks } from "@/lib/mock-data";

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

  const RequiredAsterisk = () => (
    <span style={{ color: colors.semantic.destructive }} className="ml-1">
      *
    </span>
  );

  const ValidationIcon = ({ isValid }: { isValid: boolean }) => (
    <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
      {isValid ? <GreenTickComponent /> : <GrayTickComponent />}
    </div>
  );

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="entity"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-gray-900">
                Entity
                <RequiredAsterisk />
              </FormLabel>
              <Select 
                onValueChange={field.onChange} 
                value={field.value}
                defaultValue={field.value}
              >
                <FormControl>
                  <SelectTrigger className="border-gray-300 w-full">
                    <SelectValue placeholder="Select entity" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {nigerianBanks.map((entity) => (
                    <SelectItem key={entity} value={entity}>
                      {entity}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-gray-900">
                Team Name
                <RequiredAsterisk />
              </FormLabel>
              <div className="relative">
                <FormControl>
                  <Input
                    placeholder="Enter team name"
                    {...field}
                    className="border-gray-300 pr-10 w-full"
                  />
                </FormControl>
                <ValidationIcon isValid={isNameValid} />
              </div>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Code Field */}
        <FormField
          control={form.control}
          name="code"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-gray-900">
                Code
                <RequiredAsterisk />
              </FormLabel>
              <div className="relative">
                <FormControl>
                  <Input
                    placeholder="Enter team code"
                    {...field}
                    className="border-gray-300 pr-10 w-full"
                  />
                </FormControl>
                <ValidationIcon isValid={isCodeValid} />
              </div>
              <FormDescription className="text-gray-500 text-xs">
                Min.: 3 and Max.: 5 characters
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-gray-900">
                Description
                <RequiredAsterisk />
              </FormLabel>
              <div className="relative">
                <FormControl>
                  <Textarea
                    placeholder="Enter team description"
                    {...field}
                    className="border-gray-300 min-h-[100px] w-full"
                  />
                </FormControl>
              </div>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-gray-900">
                Team Email Address
                <RequiredAsterisk />
              </FormLabel>
              <div className="relative">
                <FormControl>
                  <Input
                    type="email"
                    placeholder="Enter team email"
                    {...field}
                    className="border-gray-300 pr-10 w-full"
                  />
                </FormControl>
                <ValidationIcon isValid={isEmailValid} />
              </div>
              <FormDescription className="text-gray-500 text-xs">
                Everyone in this Team receives an email whenever a message is
                sent to this email address.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="manager"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-gray-900">
                Team Manager
                <RequiredAsterisk />
              </FormLabel>
              <Select 
                onValueChange={field.onChange} 
                value={field.value}
                defaultValue={field.value}
              >
                <FormControl>
                  <SelectTrigger className="border-gray-300 w-full">
                    <SelectValue placeholder="Select manager" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {managers.map((manager) => (
                    <SelectItem key={manager} value={manager}>
                      {manager}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200">
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
            disabled={loading}
            className="border-gray-300 text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={loading || !isFormValid}
            style={{ 
              backgroundColor: colors.primary.blue,
            }}
            className="hover:bg-[#1348C4] text-white disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            {loading ? "Saving..." : team ? "Update Team" : "Create Team"}
          </Button>
        </div>
      </form>
    </Form>
  );
}