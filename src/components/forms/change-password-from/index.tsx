"use client";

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
import { FieldGroup } from "@/components/ui/field";
import { changePasswordValidationSchema } from "@/utils/validations/profile.validations";
import { zodResolver } from "@hookform/resolvers/zod";
import { KeyRound } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

interface ChangePasswordFormProp {
  isModalOpen: boolean;
  handleModalOpen: () => void;
}

interface ChangePasswordFormData {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

const ChangePasswordForm = ({
  isModalOpen,
  handleModalOpen,
}: ChangePasswordFormProp) => {
  const initialFromData = {
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(changePasswordValidationSchema),
    defaultValues: initialFromData,
  });

  const handleChangePassword = async (data: ChangePasswordFormData) => {
    try {
      const res: any = await api.user.changePassword({
        data,
      });
      toast.success(res?.data?.message || "Password changed successfully.");
      handleModalOpen();
    } catch (error: any) {
      toast.error(
        error?.message || "An error accured while changing password.",
      );
    }
  };

  return (
    <>
      <Dialog
        open={isModalOpen}
        onOpenChange={() => {
          handleModalOpen();
          reset();
        }}
      >
        <DialogTrigger
          render={
            <Button type="button" variant="outline" className="w-full">
              <KeyRound aria-hidden="true" />
              Change Password
            </Button>
          }
        />

        <DialogContent className="sm:max-w-sm">
          <form onSubmit={handleSubmit(handleChangePassword)}>
            <DialogHeader>
              <DialogTitle>Change Paasword</DialogTitle>
            </DialogHeader>

            <FieldGroup>
              <FormInput
                {...register("currentPassword")}
                id="current-password"
                type="password"
                label="Current Password"
                placeholder="Current Password"
                error={errors.currentPassword}
              />

              <FormInput
                {...register("newPassword")}
                id="new-password"
                type="password"
                label="New Password"
                placeholder="New Password"
                error={errors.newPassword}
              />

              <FormInput
                {...register("confirmPassword")}
                id="confirm-password"
                type="password"
                label="Confirm Password"
                placeholder="Confirm Password"
                error={errors.confirmPassword}
              />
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
                className="p-4 shadow-md bg-green-600 text-white hover:bg-green-700"
              >
                Change Password
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default ChangePasswordForm;
