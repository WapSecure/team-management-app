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
  FormField,
  FormControl,
  FormDescription,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import GrayTickComponent from "@/assets/icons/components/graytick-icon-component";
import GreenTickComponent from "@/assets/icons/components/greentick-icon-component";
import { colors } from "@/lib/colors";

export const RequiredAsterisk = () => (
  <span style={{ color: colors.semantic.destructive }} className="ml-1">
    *
  </span>
);

export const ValidationIcon = ({ isValid }: { isValid: boolean }) => (
  <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
    {isValid ? <GreenTickComponent /> : <GrayTickComponent />}
  </div>
);

interface ValidatedInputFieldProps {
  control: any;
  name: string;
  label: string;
  placeholder: string;
  isValid: boolean;
  description?: string;
  type?: string;
}

export const ValidatedInputField = ({
  control,
  name,
  label,
  placeholder,
  isValid,
  description,
  type = "text",
}: ValidatedInputFieldProps) => (
  <FormField
    control={control}
    name={name}
    render={({ field }) => (
      <FormItem>
        <FormLabel className="text-gray-900">
          {label}
          <RequiredAsterisk />
        </FormLabel>
        <div className="relative">
          <FormControl>
            <Input
              placeholder={placeholder}
              type={type}
              {...field}
              className="border-gray-300 pr-10 w-full"
            />
          </FormControl>
          <ValidationIcon isValid={isValid} />
        </div>
        {description && (
          <FormDescription className="text-gray-500 text-xs">
            {description}
          </FormDescription>
        )}
        <FormMessage />
      </FormItem>
    )}
  />
);

interface SelectFieldProps {
  control: any;
  name: string;
  label: string;
  placeholder: string;
  options: string[];
}

export const SelectField = ({
  control,
  name,
  label,
  placeholder,
  options,
}: SelectFieldProps) => (
  <FormField
    control={control}
    name={name}
    render={({ field }) => (
      <FormItem>
        <FormLabel className="text-gray-900">
          {label}
          <RequiredAsterisk />
        </FormLabel>
        <Select
          onValueChange={field.onChange}
          value={field.value}
          defaultValue={field.value}
        >
          <FormControl>
            <SelectTrigger className="border-gray-300 w-full">
              <SelectValue placeholder={placeholder} />
            </SelectTrigger>
          </FormControl>
          <SelectContent>
            {options.map((option) => (
              <SelectItem key={option} value={option}>
                {option}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <FormMessage />
      </FormItem>
    )}
  />
);

interface TextareaFieldProps {
  control: any;
  name: string;
  label: string;
  placeholder: string;
}

export const TextareaField = ({
  control,
  name,
  label,
  placeholder,
}: TextareaFieldProps) => (
  <FormField
    control={control}
    name={name}
    render={({ field }) => (
      <FormItem>
        <FormLabel className="text-gray-900">
          {label}
          <RequiredAsterisk />
        </FormLabel>
        <div className="relative">
          <FormControl>
            <Textarea
              placeholder={placeholder}
              {...field}
              className="border-gray-300 min-h-[100px] w-full"
            />
          </FormControl>
        </div>
        <FormMessage />
      </FormItem>
    )}
  />
);
