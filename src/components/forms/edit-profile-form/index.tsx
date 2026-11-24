"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { api } from "@/api/api";
import FormInput from "@/components/inputs/form-input";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setUser } from "@/store/slices/user.slice";
import { editProfileValidationSchema } from "@/utils/validations/profile.validations";
import { zodResolver } from "@hookform/resolvers/zod";
import { Pencil } from "lucide-react";
import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

interface EditProfileFormProp {
  isModalOpen: boolean;
  handleModalOpen: () => void;
}

interface EditProfileFormData {
  name: string;
  username: string;
}

const EditProfileForm = ({
  isModalOpen,
  handleModalOpen,
}: EditProfileFormProp) => {
  const user: any = useAppSelector((state) => state.user.user);
  const dispatch = useAppDispatch();
  const [avatar, setAvatar] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const avatarPreviewUrl = useRef<string | null>(null);
  const initialFormData = useMemo(
    () => ({
      name: user?.name ?? "",
      username: user?.username ?? "",
    }),
    [user?.name, user?.username],
  );

  const clearAvatar = useCallback(() => {
    if (avatarPreviewUrl.current) {
      URL.revokeObjectURL(avatarPreviewUrl.current);
      avatarPreviewUrl.current = null;
    }

    setAvatar(null);
    setAvatarPreview(null);
  }, []);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<EditProfileFormData>({
    resolver: zodResolver(editProfileValidationSchema),
    defaultValues: initialFormData,
  });

  useEffect(
    () => () => {
      if (avatarPreviewUrl.current) {
        URL.revokeObjectURL(avatarPreviewUrl.current);
      }
    },
    [],
  );

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    void handleSubmit(handleEditProfile)(event);
  };

  const handleAvatarChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.currentTarget.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file.");
      event.currentTarget.value = "";
      return;
    }

    if (avatarPreviewUrl.current) {
      URL.revokeObjectURL(avatarPreviewUrl.current);
    }

    const previewUrl = URL.createObjectURL(file);
    avatarPreviewUrl.current = previewUrl;
    setAvatar(file);
    setAvatarPreview(previewUrl);
    event.currentTarget.value = "";
  };

  const handleEditProfile = async (data: EditProfileFormData) => {
    try {
      const profileData = new FormData();
      profileData.append("name", data.name);
      profileData.append("username", data.username);
      if (avatar) {
        profileData.append("avatar", avatar);
      }

      const res: any = await api.user.updateProfile({
        data: profileData,
      });
      dispatch(setUser(res?.data?.user));
      toast.success(res?.data?.message || "Profile updated successfully.");
      reset({
        name: res?.data?.user?.name ?? data.name,
        username: res?.data?.user?.username ?? data.username,
      });
      clearAvatar();
      handleModalOpen();
    } catch (error: any) {
      toast.error(error?.message || "An error accured while edit profile.");
    }
  };

  return (
    <>
      <Dialog
        open={isModalOpen}
        onOpenChange={() => {
          reset(initialFormData);
          clearAvatar();
          handleModalOpen();
        }}
      >
        <DialogTrigger
          render={
            <Button type="button" variant="outline" className="w-full">
              <Pencil aria-hidden="true" />
              Edit Profile
            </Button>
          }
        />

        <DialogContent className="sm:max-w-sm">
          <form onSubmit={onSubmit}>
            <DialogHeader>
              <DialogTitle>Edit Profile</DialogTitle>
            </DialogHeader>

            <FieldGroup>
              <FormInput
                {...register("name")}
                id="name"
                label="Name"
                placeholder="Name"
                error={errors.name}
              />
              <FormInput
                {...register("username")}
                id="username"
                label="Username"
                placeholder="Username"
                error={errors.username}
              />

              <Field>
                <FieldLabel htmlFor="avatar">Avatar</FieldLabel>
                <div className="flex items-center gap-4">
                  <div className="flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-full bg-muted text-xs text-muted-foreground">
                    {avatarPreview || user?.avatarUrl ? (
                      <Image
                        src={avatarPreview || user.avatarUrl}
                        alt="Avatar preview"
                        width={64}
                        height={64}
                        unoptimized
                        className="size-full object-cover"
                      />
                    ) : (
                      "No image"
                    )}
                  </div>
                  <Input
                    id="avatar"
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarChange}
                    aria-label="Upload an avatar image"
                    className="cursor-pointer"
                  />
                </div>
              </Field>
            </FieldGroup>

            <DialogFooter>
              <DialogClose
                render={
                  <Button type="button" variant="outline">
                    Cancel
                  </Button>
                }
              />

              <Button
                type="submit"
                disabled={isSubmitting}
                className="p-4 shadow-md bg-green-600 text-white hover:bg-green-700"
              >
                {isSubmitting ? "Saving..." : "Save"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default EditProfileForm;
