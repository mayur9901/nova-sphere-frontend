import ChatList from "@/components/chat-list";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "NovaSphere User Home",
  description:
    "Welcome to NovaSphere Messenger.",
};

const UserHomePage = () => {
  return (
    <>
      <section>
        <div className="grid grid-cols-4 gap-1 h-[calc(100vh-80px)] my-3 mx-1">
          <ChatList />
          <div className="flex justify-center items-center border col-span-3 rounded-lg shadow-xl p-2">
            Select a chat to start chating.
          </div>
        </div>
      </section>
    </>
  );
};

export default UserHomePage;
