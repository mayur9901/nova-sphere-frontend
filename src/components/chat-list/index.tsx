"use client";

// dependencies
import { useEffect, useState } from "react";
import { Input } from "../ui/input";
import Image from "next/image";
import { User } from "lucide-react";
import { useRouter } from "next/navigation";

// utils
import { apiAsyncHandler } from "@/utils/helpers";
import { api } from "@/api/api";
import useDebounce from "@/hooks/use-debounce";
import { pageRoutes } from "@/utils/constants/routes";

interface FetchedUserData {
  id: string;
  name: string;
  username: string;
  avatarUrl: string | null;
}

const ChatList = () => {
  const [searchedUsers, setSearchedUsers] = useState([]);
  const [searchValue, setSearchValue] = useState("");
  const debouncedSearchValue = useDebounce(searchValue);
  const router = useRouter();

  useEffect(() => {
    const handleSearchUsers = async () => {
      apiAsyncHandler(async () => {
        const res: any = await api.chat.searchUser({
          params: { q: debouncedSearchValue },
        });
        setSearchedUsers(res?.data?.users);
      });
    };

    if (debouncedSearchValue) {
      handleSearchUsers();
    }
  }, [debouncedSearchValue]);

  const handleSelectChat = async (user: FetchedUserData) => {
    const res: any = await api.chat.getPrivateChatInfo({
      data: { recipientId: user.id },
    });
    router.push(pageRoutes.user.chat(res?.data?.chat?.id));
  };

  return (
    <>
      <div className="relative border col-span-1 rounded-lg shadow-xl p-2 overflow-y-auto scrollbar-none">
        <Input
          id="search"
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          placeholder="Search"
          className="sticky top-0 bg-white shadow-sm py-4.5 focus-visible:ring-green-200"
        />

        <div className="flex flex-col gap-1 mt-2">
          {debouncedSearchValue &&
            searchedUsers.map((user: FetchedUserData) => (
              <div
                key={user?.id}
                onClick={() => handleSelectChat(user)}
                className="flex gap-2 items-center border rounded-lg p-1 hover:cursor-pointer"
              >
                <span className="border h-9 w-9 rounded-full">
                  {user?.avatarUrl ? (
                    <Image
                      src={user.avatarUrl}
                      alt="No Image"
                      height={36}
                      width={36}
                      loading="eager"
                      unoptimized
                      className="rounded-full"
                    />
                  ) : (
                    <span className="flex justify-center items-center h-full w-full rounded-full bg-green-300">
                      <User />
                    </span>
                  )}
                </span>
                <span className="flex flex-col">
                  <span>{user?.name}</span>
                  <span className="text-sm">@{user?.username}</span>
                </span>
              </div>
            ))}
        </div>
      </div>
    </>
  );
};

export default ChatList;
