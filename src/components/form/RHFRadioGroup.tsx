import { useId } from "react";
import {
  type Control,
  type FieldValues,
  type Path,
  type PathValue,
  useController,
  useFormContext,
} from "react-hook-form";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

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
  const generatedId = useId();
  const errorId = `${generatedId}-error`;

  const ctx = useFormContext<T>();
  const ctrl = control ?? ctx.control;

  const { field, fieldState } = useController({
    name,
    control: ctrl,
    defaultValue,
  });

  const { ref: fieldRef, value, onChange, onBlur } = field;
  const error = fieldState.error?.message;

  return (
    <div className="grid gap-3">
      {label && <Label>{label}</Label>}
      <RadioGroup
        value={value != null ? String(value) : undefined}
        onValueChange={(next) => {
          const opt = options.find((o) => String(o.value) === next);
          onChange(opt ? opt.value : next);
        }}
        onBlur={onBlur}
        ref={fieldRef}
        aria-invalid={!!fieldState.error}
        aria-describedby={fieldState.error ? errorId : undefined}
      >
        {options.map((opt) => {
          const itemId = `${generatedId}-${opt.value}`;
          return (
            <div className="flex items-center gap-2" key={opt.value}>
              <RadioGroupItem id={itemId} value={String(opt.value)} />
              <Label htmlFor={itemId}>{opt.label}</Label>
            </div>
          );
        })}
      </RadioGroup>
      {error && (
        <p id={errorId} className="text-destructive text-sm">
          {error}
        </p>
      )}
    </div>
  );
}
