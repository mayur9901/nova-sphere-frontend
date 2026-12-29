import ChatList from "@/components/chat-list";
import { Suspense } from "react";

const ChatLayout = ({ children }: LayoutProps<"/">) => {
  return (
    <Suspense fallback={<></>}>
      <section>
        <div className="grid grid-cols-4 gap-1 h-[calc(100vh-80px)] my-3 mx-1 max-md:grid-cols-1">
          <ChatList />
          {children}
        </div>
      </section>
    </Suspense>
  );
};

export default ChatLayout;
