import UserProfile from "@/components/user-profile";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "NovaSphere Profile",
  description: "User page.",
};

const UserProfilePage = () => {
  return (
    <>
      <UserProfile />
    </>
  );
};

export default UserProfilePage;
