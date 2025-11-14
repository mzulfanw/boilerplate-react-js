// FormAutocomplete.tsx
import { Autocomplete, TextField } from "@mui/material";
import {
  useController,
  useFormContext,
  type FieldValues,
  type Control,
  type Path,
  type PathValue,
} from "react-hook-form";

export interface FormAutocompleteOption {
  label: string;
  value: string | number;
}

export interface FormAutocompleteProps<T extends FieldValues>
  extends Omit<
    React.ComponentProps<typeof Autocomplete<FormAutocompleteOption>>,
    "options" | "value" | "onChange" | "renderInput"
  > {
  name: Path<T>;
  control?: Control<T>;
  defaultValue?: PathValue<T, Path<T>>;
  options: FormAutocompleteOption[];
  label?: string;
}

export function RHFAutocomplete<T extends FieldValues>({
  name,
  control,
  defaultValue,
  options,
  label,
  ...rest
}: FormAutocompleteProps<T>) {
  const ctx = useFormContext<T>();
  const ctrl = control ?? ctx.control;

  const { field, fieldState } = useController({
    name,
    control: ctrl,
    defaultValue,
  });

  const selected = options.find((o) => o.value === field.value) ?? null;

  return (
    <Autocomplete
      {...rest}
      options={options}
      value={selected}
      getOptionLabel={(o) => o.label}
      onChange={(_, opt) => field.onChange(opt?.value)}
      renderInput={(params) => (
        <TextField
          {...params}
          label={label}
          error={!!fieldState.error}
          helperText={fieldState.error?.message}
          fullWidth
        />
      )}
    />
  );
}
