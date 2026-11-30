import AuthForm from "@/components/forms/auth-form";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "NovaSphere Signup",
  description: "Signup page.",
};

const SignupPage = () => {
  return (
    <>
      <AuthForm />
    </>
  );
};

export default SignupPage;
