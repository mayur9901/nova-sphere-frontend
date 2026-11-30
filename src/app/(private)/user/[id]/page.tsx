import ChatList from "@/components/chat-list";
import UserChat from "@/components/user-chat";
import { Suspense } from "react";

const UserChatPage = () => {
  return (
    <Suspense fallback={<></>}>
      <section>
        <div className="grid grid-cols-4 gap-1 h-[calc(100vh-80px)] max-h-[calc(100vh-80px)] my-3 mx-1">
          <ChatList />
          <UserChat />
        </div>
      </section>
    </Suspense>
  );
};

export default UserChatPage;
