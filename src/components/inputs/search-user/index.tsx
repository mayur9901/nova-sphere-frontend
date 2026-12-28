"use client";

import { api } from "@/api/api";
import { Input } from "@/components/ui/input";
import useDebounce from "@/hooks/use-debounce";
import { apiAsyncHandler } from "@/utils/helpers";
import { Dispatch, SetStateAction, useEffect, useState } from "react";

const SearchUserInput = <T,>({
  setSearchedUsers,
  placeholder,
}: {
  setSearchedUsers: Dispatch<SetStateAction<T[]>>;
  placeholder?: string;
}) => {
  const [searchValue, setSearchValue] = useState("");
  const debouncedSearchValue = useDebounce(searchValue);

  useEffect(() => {
    const handleSearchUsers = async () => {
      apiAsyncHandler(async () => {
        const res: any = await api.chat.searchUser({
          params: { q: debouncedSearchValue },
        });
        setSearchedUsers(
          Array.isArray(res?.data?.users) ? res.data.users : [],
        );
      });
    };

    if (debouncedSearchValue) {
      handleSearchUsers();
    } else {
      setSearchedUsers([]);
    }
  }, [debouncedSearchValue, setSearchedUsers]);

  return (
    <>
      <Input
        id="search"
        value={searchValue}
        onChange={(e) => setSearchValue(e.target.value)}
        placeholder={placeholder || "Search"}
        className="sticky top-0 bg-white shadow-sm py-4.5 focus-visible:ring-green-200"
      />
    </>
  );
};

export default SearchUserInput;
