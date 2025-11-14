// FormSelect.tsx
import {
  useController,
  useFormContext,
  type FieldValues,
  type Control,
  type Path,
  type PathValue,
} from "react-hook-form";
import {
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  type SelectProps,
  FormHelperText,
} from "@mui/material";

export interface FormSelectOption {
  label: string;
  value: string | number;
}

export interface FormSelectProps<T extends FieldValues>
  extends Omit<SelectProps, "name" | "defaultValue" | "onChange" | "value"> {
  name: Path<T>;
  control?: Control<T>;
  defaultValue?: PathValue<T, Path<T>>;
  label?: string;
  options: FormSelectOption[];
}

export function RHFSelect<T extends FieldValues>({
  name,
  control,
  defaultValue,
  label,
  options,
  ...rest
}: FormSelectProps<T>) {
  const ctx = useFormContext<T>();
  const ctrl = control ?? ctx.control;

  const { field, fieldState } = useController({
    name,
    control: ctrl,
    defaultValue,
  });

  const id = rest.id ?? name;

  return (
    <FormControl fullWidth error={!!fieldState.error}>
      {label && <InputLabel id={`${id}-label`}>{label}</InputLabel>}
      <Select
        {...rest}
        labelId={`${id}-label`}
        id={id}
        label={label}
        value={field.value ?? ""}
        onChange={field.onChange}
        onBlur={field.onBlur}
      >
        {options.map((opt) => (
          <MenuItem key={opt.value} value={opt.value}>
            {opt.label}
          </MenuItem>
        ))}
      </Select>
      <FormHelperText>{fieldState.error?.message}</FormHelperText>
    </FormControl>
  );
}
