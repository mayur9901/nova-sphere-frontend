import UserChat from "@/components/user-chat";
import { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "NovaSphere Chat",
  description: "Chat page.",
};

const UserChatPage = () => {
  return (
    <Suspense fallback={<></>}>
      <UserChat />
    </Suspense>
  );
};

export default UserChatPage;
