import React, { useRef, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import type { SearchInputProps } from "@/types/components/search";

export default function SearchInput({
  placeholder = "What are you looking for?",
  defaultValue = "",
  onSearch,
  className = "",
}: SearchInputProps) {
  const [q, setQ] = useState(defaultValue);
  const formRef = useRef<HTMLFormElement>(null);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    onSearch?.(q.trim());
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      className={`relative flex items-center ${className}`}
      role="search"
      aria-label="Site search"
    >
      {/* Input with room for the icon button */}
      <Input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder={placeholder}
        className="pr-10 rounded-2xl bg-muted/50 h-10"
      />

      {/* Submit button overlaid on the right */}
      <Button
        type="submit"
        size="icon"
        variant="ghost"
        className="absolute right-1 h-8 w-8 rounded-xl"
        aria-label="Search"
      >
        <Search className="h-4 w-4" />
      </Button>
    </form>
  );
}
