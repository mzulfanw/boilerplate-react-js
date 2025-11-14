// FormRadioGroup.tsx
import {
  RadioGroup,
  FormControlLabel,
  Radio,
  FormControl,
  FormLabel,
  FormHelperText,
} from "@mui/material";
import {
  useController,
  useFormContext,
  type FieldValues,
  type Control,
  type Path,
  type PathValue,
} from "react-hook-form";

export interface FormRadioOption {
  label: string;
  value: string | number;
}

export interface FormRadioGroupProps<T extends FieldValues> {
  name: Path<T>;
  label?: string;
  options: FormRadioOption[];
  control?: Control<T>;
  defaultValue?: PathValue<T, Path<T>>;
}

export function RHFRadioGroup<T extends FieldValues>({
  name,
  label,
  options,
  control,
  defaultValue,
}: FormRadioGroupProps<T>) {
  const ctx = useFormContext<T>();
  const ctrl = control ?? ctx.control;

  const { field, fieldState } = useController({
    name,
    control: ctrl,
    defaultValue,
  });

  return (
    <FormControl error={!!fieldState.error}>
      {label && <FormLabel>{label}</FormLabel>}
      <RadioGroup {...field}>
        {options.map((opt) => (
          <FormControlLabel
            key={opt.value}
            value={opt.value}
            control={<Radio />}
            label={opt.label}
          />
        ))}
      </RadioGroup>
      <FormHelperText>{fieldState.error?.message}</FormHelperText>
    </FormControl>
  );
}
