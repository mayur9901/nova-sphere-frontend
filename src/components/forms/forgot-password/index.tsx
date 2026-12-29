"use client";

import { api } from "@/api/api";
import FormInput from "@/components/inputs/form-input";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Field, FieldGroup } from "@/components/ui/field";
import { SEND_OTP_PURPOSE } from "@/utils/constants";
import { pageRoutes } from "@/utils/constants/routes";
import { apiAsyncHandler } from "@/utils/helpers";
import {
  forgotPasswordSchema,
  ForgotPasswordType,
} from "@/utils/validations/auth.validations";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

const ForgotPasswordForm = () => {
  const router = useRouter();
  const initialFormData: ForgotPasswordType = {
    email: "",
    newPassword: "",
    confirmPassword: "",
    otp: "",
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
    trigger,
    getValues,
    reset,
  } = useForm<ForgotPasswordType>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: initialFormData,
  });

  const handleSendOtp = async () => {
    apiAsyncHandler(
      async () => {
        const isEmailValid = await trigger("email");
        if (!isEmailValid) return;

        const email = getValues("email");

        const res: any = await api.auth.sendOtp({
          data: { email, purpose: SEND_OTP_PURPOSE.PASSWORD_RESET },
        });

        toast.success(
          res?.data?.message ||
            "OTP sent successfully. It is valid for 5 minutes.",
        );
      },
      (error: any) => {
        toast.error(error?.message || "An Error accured while sending otp");
      },
    );
  };

  const onSubmit = (data: ForgotPasswordType) => {
    apiAsyncHandler(
      async () => {
        const res: any = await api.auth.forgotPassword({ data });
        reset(initialFormData);
        toast.success(res?.data?.message || "Password reset successfully.");
        router.push(pageRoutes.auth.login);
        router.refresh();
      },
      (error: any) => {
        toast.error(error?.message || "Failed to reset password.");
      },
    );
  };

  return (
    <>
      <section>
        <div className="container mx-auto p-4 mt-4">
          <div className="flex items-center justify-center mx-auto max-w-md">
            <div className="w-full">
              <Card className="shadow-xl">
                <CardHeader>
                  <CardTitle>Reset Password</CardTitle>
                  <CardDescription>
                    Enter your information below to reset password.
                  </CardDescription>
                </CardHeader>

                <CardContent>
                  <form onSubmit={handleSubmit(onSubmit)}>
                    <FieldGroup>
                      <FormInput
                        {...register("email")}
                        id="email"
                        label="Email"
                        placeholder="Email"
                        error={errors.email}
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

                      <FormInput
                        {...register("otp")}
                        id="otp"
                        label="OTP"
                        type="number"
                        placeholder="Enter OTP"
                        error={errors.otp}
                      />

                      <Field>
                        <span className="flex justify-center">
                          <Button
                            type="button"
                            onClick={handleSendOtp}
                            className="p-4 shadow-md bg-green-600 text-white hover:bg-green-700"
                          >
                            Send OTP
                          </Button>
                        </span>
                      </Field>

                      <Field>
                        <span className="flex justify-center">
                          <Button
                            type="submit"
                            className="p-4 shadow-md bg-green-600 text-white hover:bg-green-700"
                          >
                            Reset Password
                          </Button>
                        </span>
                      </Field>
                    </FieldGroup>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ForgotPasswordForm;
