import type * as React from "react";
import { useId } from "react";
import {
  type Control,
  type FieldValues,
  type Path,
  type PathValue,
  useController,
  useFormContext,
} from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

export interface FormTextFieldProps<TFieldValues extends FieldValues>
  extends Omit<
    React.ComponentProps<"input">,
    "name" | "defaultValue" | "value" | "onChange" | "onBlur"
  > {
  name: Path<TFieldValues>;
  control?: Control<TFieldValues>;
  defaultValue?: PathValue<TFieldValues, Path<TFieldValues>>;
  label?: React.ReactNode;
  helperText?: React.ReactNode;
  multiline?: boolean;
  rows?: number;
}

export function RHFTextField<TFieldValues extends FieldValues>(
  props: FormTextFieldProps<TFieldValues>,
) {
  const {
    name,
    control,
    defaultValue,
    label,
    helperText,
    multiline,
    rows,
    id,
    className,
    ...rest
  } = props;

  const generatedId = useId();
  const inputId = id ?? generatedId;
  const messageId = `${inputId}-message`;

  const ctx = useFormContext<TFieldValues>();
  const usedControl = control ?? ctx.control;

  const { field, fieldState } = useController({
    name,
    control: usedControl,
    defaultValue,
  });

  const { ref: fieldRef, value, onChange, onBlur } = field;
  const error = fieldState.error?.message;
  const describedBy = error || helperText ? messageId : undefined;

  return (
    <div className="grid gap-2">
      {label && <Label htmlFor={inputId}>{label}</Label>}
      {multiline ? (
        <Textarea
          {...(rest as React.ComponentProps<"textarea">)}
          rows={rows}
          id={inputId}
          name={name}
          className={className}
          value={value ?? ""}
          onChange={onChange}
          onBlur={onBlur}
          ref={fieldRef}
          aria-invalid={!!fieldState.error}
          aria-describedby={describedBy}
        />
      ) : (
        <Input
          {...rest}
          id={inputId}
          name={name}
          className={className}
          value={value ?? ""}
          onChange={onChange}
          onBlur={onBlur}
          ref={fieldRef}
          aria-invalid={!!fieldState.error}
          aria-describedby={describedBy}
        />
      )}
      {(error || helperText) && (
        <p
          id={messageId}
          className={cn(
            "text-sm",
            error ? "text-destructive" : "text-muted-foreground",
          )}
        >
          {error ?? helperText}
        </p>
      )}
    </div>
  );
}
