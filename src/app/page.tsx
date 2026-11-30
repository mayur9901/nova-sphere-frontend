import Home from "@/components/home";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "NovaSphere Home",
  description:
    "Welcome to NovaSphere Messenger.",
};

const HomePage = () => {
  return (
    <>
      <Home />
    </>
  );
};

export default HomePage;
