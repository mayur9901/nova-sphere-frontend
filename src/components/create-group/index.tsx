"use client";

import { ChangeEvent, useEffect, useRef, useState } from "react";
import { Button } from "../ui/button";
import { Card, CardContent, CardTitle } from "../ui/card";
import SearchUserInput from "../inputs/search-user";
import { Input } from "../ui/input";
import Image from "next/image";
import { User, Users } from "lucide-react";
import { Checkbox } from "../ui/checkbox";
import { apiAsyncHandler } from "@/utils/helpers";
import { toast } from "sonner";
import { api } from "@/api/api";
import { useRouter } from "next/navigation";
import { pageRoutes } from "@/utils/constants/routes";

interface FetchedUserData {
  id: string;
  name: string;
  username: string;
  avatarUrl: string | null;
}

const CreateGroup = () => {
  const [groupName, setGroupName] = useState("");
  const [selectedMembers, setSelectedMembers] = useState<
    Map<string, FetchedUserData>
  >(new Map());
  const [searchedUsers, setSearchedUsers] = useState([]);
  const [avatar, setAvatar] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const avatarPreviewUrl = useRef<string | null>(null);
  const avatarInputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(
    () => () => {
      if (avatarPreviewUrl.current) {
        URL.revokeObjectURL(avatarPreviewUrl.current);
      }
    },
    [],
  );

  const handleSelectGroupMembers = (
    user: FetchedUserData,
    checked: boolean,
  ) => {
    setSelectedMembers((members) => {
      const updatedMembers = new Map(members);
      if (checked) {
        updatedMembers.set(user.id, user);
      } else {
        updatedMembers.delete(user.id);
      }
      return updatedMembers;
    });
  };

  const handleSelectAvatar = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.currentTarget.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file.");
      e.currentTarget.value = "";
      return;
    }

    if (avatarPreviewUrl.current) {
      URL.revokeObjectURL(avatarPreviewUrl.current);
    }

    const previewUrl = URL.createObjectURL(file);
    avatarPreviewUrl.current = previewUrl;
    setAvatar(file);
    setAvatarPreview(previewUrl);
    e.currentTarget.value = "";
  };

  const handleCreateUser = () => {
    apiAsyncHandler(
      async () => {
        const formData = new FormData();
        const groupMembers = Array.from(selectedMembers.keys());
        formData.append("groupName", groupName);
        formData.append("groupMembers", JSON.stringify(groupMembers));

        if (avatar) {
          formData.append("avatar", avatar);
        }

        const res: any = await api.chat.createGroup({ data: formData });
        router.push(pageRoutes.user.chat(res?.data?.chat?.id));
      },
      (error: any) => {
        toast.error(error?.message || "An error accured while creating group.");
      },
    );
  };

  return (
    <>
      <main className="flex justify-center px-4 py-10">
        <Card className="w-full max-w-xl">
          <div className="flex flex-col items-center">
            <CardTitle className="text-xl font-semibold">
              Create Group
            </CardTitle>

            <CardContent className="mt-5 flex flex-col gap-3 w-full">
              <div className="flex justify-center">
                <span
                  onClick={() => avatarInputRef.current?.click()}
                  className="flex justify-center items-center h-15 w-15 rounded-full cursor-pointer"
                >
                  <input
                    ref={avatarInputRef}
                    onChange={handleSelectAvatar}
                    type="file"
                    className="hidden"
                  />
                  {avatarPreview ? (
                    <Image
                      src={avatarPreview}
                      alt="avatar"
                      height={15}
                      width={15}
                      unoptimized
                      className="size-full object-cover rounded-full"
                    />
                  ) : (
                    <span className="flex justify-center items-center h-15 w-15 rounded-full bg-green-300">
                      <Users />
                    </span>
                  )}
                </span>
              </div>

              <Input
                id="group-name"
                value={groupName}
                onChange={(e) => setGroupName(e.target.value)}
                placeholder="Group Name"
                className="sticky top-0 bg-white shadow-sm py-4.5 focus-visible:ring-green-200"
              />

              <SearchUserInput
                setSearchedUsers={setSearchedUsers}
                placeholder="Search User"
              />

              <div className="flex flex-col gap-2 max-h-62.5 overflow-y-auto">
                {searchedUsers &&
                  searchedUsers.map((user: FetchedUserData) => (
                    <div
                      key={user.id}
                      className="flex gap-2 items-center border rounded-lg p-1 hover:cursor-pointer"
                    >
                      <Checkbox
                        id={user.id}
                        checked={selectedMembers.has(user.id)}
                        onCheckedChange={(checked) =>
                          handleSelectGroupMembers(user, checked === true)
                        }
                      />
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
                        <span>{user.name}</span>
                        <span className="text-sm">@{user.username}</span>
                      </span>
                    </div>
                  ))}

                {selectedMembers &&
                  !searchedUsers.length &&
                  Array.from(selectedMembers.values()).map(
                    (user: FetchedUserData) => (
                      <div
                        key={user.id}
                        className="flex gap-2 items-center border rounded-lg p-1 hover:cursor-pointer"
                      >
                        <Checkbox
                          id={user.id}
                          checked={selectedMembers.has(user.id)}
                          onCheckedChange={(checked) =>
                            handleSelectGroupMembers(user, checked === true)
                          }
                        />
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
                          <span>{user.name}</span>
                          <span className="text-sm">@{user.username}</span>
                        </span>
                      </div>
                    ),
                  )}
              </div>

              <div className="flex justify-center">
                <Button
                  onClick={handleCreateUser}
                  className="p-4 shadow-md bg-green-600 text-white hover:bg-green-700"
                >
                  Create Group
                </Button>
              </div>
            </CardContent>
          </div>
        </Card>
      </main>
    </>
  );
};

export default CreateGroup;
