import { CheckIcon, ChevronsUpDownIcon } from "lucide-react";
import { useId, useState } from "react";
import {
  type Control,
  type FieldValues,
  type Path,
  type PathValue,
  useController,
  useFormContext,
} from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";

export interface FormAutocompleteOption {
  label: string;
  value: string | number;
}

export interface FormAutocompleteProps<T extends FieldValues> {
  name: Path<T>;
  control?: Control<T>;
  defaultValue?: PathValue<T, Path<T>>;
  options: FormAutocompleteOption[];
  label?: string;
  placeholder?: string;
  searchPlaceholder?: string;
  emptyText?: string;
  disabled?: boolean;
  id?: string;
  className?: string;
}

export function RHFAutocomplete<T extends FieldValues>({
  name,
  control,
  defaultValue,
  options,
  label,
  placeholder,
  searchPlaceholder,
  emptyText,
  disabled,
  id,
  className,
}: FormAutocompleteProps<T>) {
  const [open, setOpen] = useState(false);
  const generatedId = useId();
  const triggerId = id ?? generatedId;
  const errorId = `${triggerId}-error`;

  const ctx = useFormContext<T>();
  const ctrl = control ?? ctx.control;

  const { field, fieldState } = useController({
    name,
    control: ctrl,
    defaultValue,
  });

  const { ref: fieldRef, value, onChange, onBlur } = field;
  const selected = options.find((o) => o.value === value) ?? null;
  const error = fieldState.error?.message;

  return (
    <div className="grid gap-2">
      {label && <Label htmlFor={triggerId}>{label}</Label>}
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            id={triggerId}
            ref={fieldRef}
            role="combobox"
            variant="outline"
            aria-expanded={open}
            aria-invalid={!!fieldState.error}
            aria-describedby={fieldState.error ? errorId : undefined}
            disabled={disabled}
            onBlur={onBlur}
            className={cn(
              "w-full justify-between bg-transparent font-normal hover:bg-ink/5",
              !selected && "text-muted-foreground",
              className,
            )}
          >
            {selected ? selected.label : (placeholder ?? "Select...")}
            <ChevronsUpDownIcon className="size-4 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent
          align="start"
          className="w-(--radix-popover-trigger-width) p-0"
        >
          <Command>
            <CommandInput placeholder={searchPlaceholder ?? "Search..."} />
            <CommandList>
              <CommandEmpty>{emptyText ?? "No results found."}</CommandEmpty>
              <CommandGroup>
                {options.map((opt) => (
                  <CommandItem
                    key={opt.value}
                    value={opt.label}
                    onSelect={() => {
                      onChange(opt.value);
                      setOpen(false);
                    }}
                  >
                    <CheckIcon
                      className={cn(
                        "size-4",
                        value === opt.value ? "opacity-100" : "opacity-0",
                      )}
                    />
                    {opt.label}
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
      {error && (
        <p id={errorId} className="text-destructive text-sm">
          {error}
        </p>
      )}
    </div>
  );
}
