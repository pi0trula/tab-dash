import { Search } from "lucide-react";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "../ui/input-group";
import { useState } from "react";
import { useSearchConfig } from "../../hooks/useSearchConfig";

export default function SearchInput() {
  const [value, setValue] = useState("");

  const { searchEngine, openInNewTab } = useSearchConfig();

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const handleSearch = () => {
    let url = `${searchEngine}${value}`;
    console.log(url);

    openInNewTab ? window.open(url, "_blank") : (window.location.href = url);
  };

  return (
    <InputGroup>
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
  );
}
