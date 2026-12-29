import ForgotPasswordForm from "@/components/forms/forgot-password";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "NovaSphere Forgot Password",
  description: "Forgot password page.",
};

const ForgotPasswordPage = () => {
  return (
    <>
      <ForgotPasswordForm />
    </>
  );
};

export default ForgotPasswordPage;
