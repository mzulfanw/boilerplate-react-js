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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

export interface FormSelectOption {
  label: string;
  value: string | number;
}

export interface FormSelectProps<T extends FieldValues> {
  name: Path<T>;
  control?: Control<T>;
  defaultValue?: PathValue<T, Path<T>>;
  label?: string;
  options: FormSelectOption[];
  placeholder?: string;
  disabled?: boolean;
  id?: string;
  className?: string;
}

export function RHFSelect<T extends FieldValues>({
  name,
  control,
  defaultValue,
  label,
  options,
  placeholder,
  disabled,
  id,
  className,
}: FormSelectProps<T>) {
  const generatedId = useId();
  const selectId = id ?? generatedId;
  const errorId = `${selectId}-error`;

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
    <div className="grid gap-2">
      {label && <Label htmlFor={selectId}>{label}</Label>}
      <Select
        value={value != null ? String(value) : undefined}
        onValueChange={(next) => {
          const opt = options.find((o) => String(o.value) === next);
          onChange(opt ? opt.value : next);
        }}
        disabled={disabled}
      >
        <SelectTrigger
          id={selectId}
          className={cn("w-full", className)}
          aria-invalid={!!fieldState.error}
          onBlur={onBlur}
          ref={fieldRef}
          aria-describedby={fieldState.error ? errorId : undefined}
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {options.map((opt) => (
            <SelectItem key={opt.value} value={String(opt.value)}>
              {opt.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {error && (
        <p id={errorId} className="text-destructive text-sm">
          {error}
        </p>
      )}
    </div>
  );
}
