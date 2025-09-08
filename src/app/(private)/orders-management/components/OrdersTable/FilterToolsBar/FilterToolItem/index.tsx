import { ChevronDown } from "lucide-react";
import React, { useEffect, useMemo, useState } from "react";

import { ButtonCustom } from "@/components/common/form/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/DropdownMenu";
import { cn } from "@/utils";

type Item = {
  id: string;
  label: React.ReactNode;
};

type Props = {
  label: React.ReactNode;
  items: Item[];
  value?: string[];
  // eslint-disable-next-line no-unused-vars
  onChange?: (selectedIds: string[]) => void;
  triggerClassName?: string;
};

export const FilterToolItem = (props: Props) => {
  const { label, items, value, onChange, triggerClassName } = props;

  const isControlled = value !== undefined;

  const initial = useMemo(() => new Set<string>(value ?? []), [value]);

  const [selected, setSelected] = useState<Set<string>>(initial);

  // Sync when controlled value changes
  useEffect(() => {
    if (isControlled) {
      setSelected(new Set(value));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  const toggle = (id: string, next: boolean) => {
    const nextSet = new Set(selected);

    if (next) nextSet.add(id);
    else nextSet.delete(id);

    if (!isControlled) setSelected(nextSet);
    onChange?.([...nextSet]);
  };

  const handleClear = () => {
    if (!isControlled) setSelected(new Set());
    onChange?.([]);
  };

  const isChecked = (id: string) => selected.has(id);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <ButtonCustom
          suffixIcon={<ChevronDown />}
          className={cn(
            "data-[state=open]:bg-neutral-black data-[state=open]:text-neutral-white w-fit bg-transparent shadow-none ring-0 hover:bg-neutral-100 focus-visible:ring-0",
            triggerClassName,
          )}
        >
          {label}
        </ButtonCustom>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="start"
        sideOffset={8}
        className="border-neutral-100"
      >
        {items.map((it) => (
          <DropdownMenuCheckboxItem
            key={it.id}
            checked={isChecked(it.id)}
            onSelect={(e: Event) => e.preventDefault()}
            onCheckedChange={(checked: boolean | "indeterminate") =>
              toggle(it.id, Boolean(checked))
            }
          >
            {it.label}
          </DropdownMenuCheckboxItem>
        ))}

        <DropdownMenuSeparator />

        <div className="flex justify-end p-2">
          <ButtonCustom variant="ghost" size="sm" onClick={handleClear}>
            Clear
          </ButtonCustom>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
