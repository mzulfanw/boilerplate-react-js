import { useId } from "react";
import {
  type Control,
  type FieldValues,
  type Path,
  useController,
  useFormContext,
} from "react-hook-form";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

export interface FormCheckboxProps<T extends FieldValues> {
  name: Path<T>;
  label: string;
  control?: Control<T>;
}

export function RHFCheckbox<T extends FieldValues>({
  name,
  label,
  control,
}: FormCheckboxProps<T>) {
  const generatedId = useId();
  const errorId = `${generatedId}-error`;

  const ctx = useFormContext<T>();
  const ctrl = control ?? ctx.control;

  const { field, fieldState } = useController({
    name,
    control: ctrl,
  });

  const { ref: fieldRef, value, onChange, onBlur } = field;
  const error = fieldState.error?.message;

  return (
    <div className="grid gap-1.5">
      <div className="flex items-center gap-2">
        <Checkbox
          id={generatedId}
          ref={fieldRef}
          checked={!!value}
          onCheckedChange={(checked) => onChange(checked === true)}
          onBlur={onBlur}
          aria-invalid={!!fieldState.error}
          aria-describedby={fieldState.error ? errorId : undefined}
        />
        <Label htmlFor={generatedId}>{label}</Label>
      </div>
      {error && (
        <p id={errorId} className="text-destructive text-sm">
          {error}
        </p>
      )}
    </div>
  );
}
