import { Search } from "lucide-react";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "../ui/input-group";
import { useState } from "react";
import { useConfig } from "@/context/ConfigProvider";

export default function SearchInput() {
  const [value, setValue] = useState("");

  const { searchVisible, searchEngine, openInNewTab } = useConfig();

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const handleSearch = () => {
    let url = `${searchEngine}${value}`;
    setValue("");

    openInNewTab ? window.open(url, "_blank") : (window.location.href = url);
  };

  return !searchVisible ? null : (
    <div className="w-full flex justify-center pl-4 pr-4 pt-4">
      <InputGroup className="w-150 h-12">
        <InputGroupInput
          value={value}
          placeholder="Search..."
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <InputGroupAddon>
          <Search />
        </InputGroupAddon>
        <InputGroupAddon align="inline-end">
          <InputGroupButton variant="secondary" onClick={handleSearch}>
            Search
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  );
}
