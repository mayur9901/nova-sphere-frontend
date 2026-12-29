import { Metadata } from "next";

export const metadata: Metadata = {
  title: "NovaSphere User Home",
  description: "Welcome to NovaSphere Messenger.",
};

const UserHomePage = () => {
  return (
    <>
      <div className="flex justify-center items-center border col-span-3 rounded-lg shadow-xl p-2 max-md:hidden">
        Select a chat to start chating.
      </div>
    </>
  );
};

export default UserHomePage;
