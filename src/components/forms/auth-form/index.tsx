"use client";

// dependencies
import Image from "next/image";
import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type Resolver } from "react-hook-form";

// shadcn-ui components
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";

// custom components
import FormInput from "@/components/inputs/form-input";

// utils
import {
  loginValidationSchema,
  signupValidationSchema,
} from "@/utils/validations/auth.validations";
import { apiAsyncHandler } from "@/utils/helpers";
import { api } from "@/api/api";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";
import { pageRoutes } from "@/utils/constants/routes";
import { useAppDispatch } from "@/store/hooks";
import { setUser } from "@/store/slices/user.slice";
import { SEND_OTP_PURPOSE } from "@/utils/constants";
import Link from "next/link";

interface AuthFormProps {
  isLogin?: boolean;
}

interface AuthFormData {
  name?: string;
  username?: string;
  email: string;
  password: string;
  confirmPassword?: string;
  otp?: string;
}

const AuthForm = ({ isLogin = false }: AuthFormProps) => {
  const [avatar, setAvatar] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const avatarPreviewUrl = useRef<string | null>(null);

  const router = useRouter();
  const dispatch = useAppDispatch();

  const validationSchema = isLogin
    ? loginValidationSchema
    : signupValidationSchema;

  const initialFormData: AuthFormData = isLogin
    ? {
        email: "",
        password: "",
      }
    : {
        name: "",
        username: "",
        email: "",
        password: "",
        confirmPassword: "",
        otp: "",
      };

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    getValues,
    trigger,
  } = useForm<AuthFormData>({
    resolver: zodResolver(validationSchema) as Resolver<AuthFormData>,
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

  const handleSendOtp = async () => {
    try {
      const isEmailValid = await trigger("email");
      if (!isEmailValid) return;

      const email = getValues("email");

      const res: any = await api.auth.sendOtp({
        data: { email, purpose: SEND_OTP_PURPOSE.SIGNUP },
      });
      toast.success(
        res?.data?.message ||
          "OTP sent successfully. It is valid for 5 minutes.",
      );
    } catch (error: any) {
      toast.error(error?.message || "An Error accured while sending otp");
    }
  };

  const onSubmit = async (data: AuthFormData) => {
    apiAsyncHandler(
      async () => {
        if (isLogin) {
          const res: any = await api.auth.login({ data });
          dispatch(setUser(res?.data?.user));
          reset(initialFormData);
          toast.success(
            res?.data?.message || "You are Logged In successfully.",
          );
          router.push(pageRoutes.user.home);
          router.refresh();
        } else {
          const signupData = new FormData();
          Object.entries(data).forEach(([key, value]) => {
            if (typeof value === "string") {
              signupData.append(key, value);
            }
          });
          if (avatar) {
            signupData.append("avatar", avatar);
          }

          const res: any = await api.auth.signup({ data: signupData });
          dispatch(setUser(res?.data?.user));
          reset(initialFormData);
          toast.success(
            res?.data?.message || "You are Signed Up successfully.",
          );
          router.push(pageRoutes.user.home);
          router.refresh();
        }
      },
      (error: any) => {
        if (isLogin) {
          toast.error(error?.message || "An error occured while Log In.");
        } else {
          toast.error(error?.message || "An error occured while Sign Up.");
        }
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
                  <CardTitle>
                    {isLogin ? "Login to your account" : "Create an account"}
                  </CardTitle>
                  <CardDescription>
                    {isLogin
                      ? "Enter your information below to login to your account"
                      : "Enter your information below to create your account"}
                  </CardDescription>
                </CardHeader>

                <CardContent>
                  <form onSubmit={handleSubmit(onSubmit)}>
                    <FieldGroup>
                      {!isLogin && (
                        <FormInput
                          {...register("name")}
                          id="name"
                          label="Name"
                          placeholder="Name"
                          error={errors.name}
                        />
                      )}

                      {!isLogin && (
                        <FormInput
                          {...register("username")}
                          id="username"
                          label="Username"
                          placeholder="Username"
                          error={errors.username}
                        />
                      )}

                      <FormInput
                        {...register("email")}
                        id="email"
                        label="Email"
                        placeholder="Email"
                        error={errors.email}
                      />

                      <FormInput
                        {...register("password")}
                        id="password"
                        label="Password"
                        type="password"
                        placeholder="Password"
                        error={errors.password}
                      />

                      {!isLogin && (
                        <FormInput
                          {...register("confirmPassword")}
                          id="confirm-password"
                          label="Confirm Password"
                          type="password"
                          placeholder="Confirm Password"
                          error={errors.confirmPassword}
                        />
                      )}

                      {!isLogin && (
                        <Field>
                          <FieldLabel htmlFor="avatar">Avatar</FieldLabel>
                          <div className="flex items-center gap-4">
                            <div className="flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-full bg-muted text-xs text-muted-foreground">
                              {avatarPreview ? (
                                <Image
                                  src={avatarPreview}
                                  alt="Selected avatar preview"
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
                      )}

                      {!isLogin && (
                        <FormInput
                          {...register("otp")}
                          id="otp"
                          label="OTP"
                          type="number"
                          placeholder="Enter OTP"
                          error={errors.otp}
                        />
                      )}

                      {!isLogin && (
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
                      )}

                      <Field>
                        <span className="flex flex-col items-center gap-3">
                          {isLogin && (
                            <Link
                              href={pageRoutes.auth.forgotPassword}
                              className="text-green-600 hover:underline"
                            >
                              Forgot Password?
                            </Link>
                          )}
                          <Button
                            type="submit"
                            className="p-4 shadow-md bg-green-600 text-white hover:bg-green-700"
                          >
                            {isLogin ? "Log In" : "Sign Up"}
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

export default AuthForm;
