import { useId } from "react";
import {
  type Control,
  type FieldValues,
  type Path,
  useController,
  useFormContext,
} from "react-hook-form";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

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
        <Switch
          id={generatedId}
          ref={fieldRef}
          checked={!!value}
          onCheckedChange={onChange}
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
