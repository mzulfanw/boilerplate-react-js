import * as React from "react";
import TextField, { type TextFieldProps } from "@mui/material/TextField";
import {
  useController,
  useFormContext,
  type FieldValues,
  type Path,
  type PathValue,
  type Control,
} from "react-hook-form";

export interface FormTextFieldProps<TFieldValues extends FieldValues>
  extends Omit<
    TextFieldProps,
    "name" | "defaultValue" | "value" | "onChange" | "onBlur" | "helperText"
  > {
  name: Path<TFieldValues>;
  control?: Control<TFieldValues>;
  defaultValue?: PathValue<TFieldValues, Path<TFieldValues>>;
  helperText?: React.ReactNode;
}

export function RHFTextField<TFieldValues extends FieldValues>(
  props: FormTextFieldProps<TFieldValues>,
) {
  const { name, control, defaultValue, helperText, ...rest } = props;

  const ctx = useFormContext<TFieldValues>();
  const usedControl = control ?? ctx.control;

  const { field, fieldState } = useController({
    name,
    control: usedControl,
    defaultValue,
  });

  return (
    <TextField
      {...rest}
      name={name}
      value={field.value ?? ""}
      onChange={field.onChange}
      onBlur={field.onBlur}
      inputRef={field.ref}
      error={!!fieldState.error}
      helperText={fieldState.error?.message ?? helperText}
      fullWidth={rest.fullWidth ?? true}
    />
  );
}
