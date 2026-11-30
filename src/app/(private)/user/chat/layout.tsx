import ChatList from "@/components/chat-list";

const ChatLayout = ({ children }: LayoutProps<"/">) => {
  return (
    <>
      <section>
        <div className="grid grid-cols-4 gap-1 h-[calc(100vh-80px)] my-3 mx-1">
          <ChatList />
          {children}
        </div>
      </section>
    </>
  );
};

export default ChatLayout;
