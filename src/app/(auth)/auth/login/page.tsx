import AuthForm from "@/components/forms/auth-form";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "NovaSphere Login",
  description: "Login page.",
};

const LoginPage = () => {
  return (
    <>
      <AuthForm isLogin={true} />
    </>
  );
};

export default LoginPage;
