// FormSwitch.tsx
import { Switch, FormControlLabel } from "@mui/material";
import {
  useController,
  useFormContext,
  type FieldValues,
  type Control,
  type Path,
} from "react-hook-form";

export interface FormSwitchProps<T extends FieldValues> {
  name: Path<T>;
  label: string;
  control?: Control<T>;
}

export function RHFSwitch<T extends FieldValues>({
  name,
  label,
  control,
}: FormSwitchProps<T>) {
  const ctx = useFormContext<T>();
  const ctrl = control ?? ctx.control;

  const { field } = useController({
    name,
    control: ctrl,
  });

  return (
    <FormControlLabel
      label={label}
      control={
        <Switch
          checked={!!field.value}
          onChange={(e) => field.onChange(e.target.checked)}
        />
      }
    />
  );
}
