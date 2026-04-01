"use client"

import * as React from "react"
import { Check, ChevronsUpDown } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

type Option = { label: string; value: string };
type GroupedOption = { group: string, localities: Option[] };
type ComboboxOptions = (Option | GroupedOption)[];

function isGroupedOption(option: Option | GroupedOption): option is GroupedOption {
  return (option as GroupedOption).localities !== undefined;
}

interface ComboboxProps {
    options: ComboboxOptions;
    value?: string;
    onChange: (value: string) => void;
    placeholder?: string;
    searchPlaceholder?: string;
    noResultsText?: string;
}

export function Combobox({ options, value, onChange, placeholder, searchPlaceholder, noResultsText }: ComboboxProps) {
  const [open, setOpen] = React.useState(false)

  const getLabel = (currentValue?: string) => {
    if (!currentValue) return placeholder ?? "Select option...";

    for (const option of options) {
      if (isGroupedOption(option)) {
        const found = option.localities.find(item => item.value === currentValue);
        if (found) return found.label;
      } else {
        if (option.value === currentValue) return option.label;
      }
    }
    return placeholder ?? "Select option...";
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-full justify-between"
        >
          {getLabel(value)}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[--radix-popover-trigger-width] p-0">
        <Command>
          <CommandInput placeholder={searchPlaceholder ?? "Search..."} />
          <CommandList>
            <CommandEmpty>{noResultsText ?? "No results found."}</CommandEmpty>
            {options.map((option, index) => {
              if (isGroupedOption(option)) {
                return (
                  <CommandGroup key={`${option.group}-${index}`} heading={option.group}>
                    {option.localities.map((item) => (
                      <CommandItem
                        key={item.value}
                        value={item.label} // Search by label
                        onSelect={() => {
                          onChange(item.value === value ? "" : item.value)
                          setOpen(false)
                        }}
                      >
                        <Check
                          className={cn(
                            "mr-2 h-4 w-4",
                            value === item.value ? "opacity-100" : "opacity-0"
                          )}
                        />
                        {item.label}
                      </CommandItem>
                    ))}
                  </CommandGroup>
                )
              }
              // Handle non-grouped options if any
              return (
                 <CommandItem
                    key={option.value}
                    value={option.label}
                    onSelect={() => {
                      onChange(option.value === value ? "" : option.value)
                      setOpen(false)
                    }}
                  >
                    <Check
                      className={cn(
                        "mr-2 h-4 w-4",
                        value === option.value ? "opacity-100" : "opacity-0"
                      )}
                    />
                    {option.label}
                  </CommandItem>
              )
            })}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}

    