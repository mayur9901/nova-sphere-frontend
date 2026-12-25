import CreateGroup from "@/components/create-group";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "NovaSphere Create Group",
  description: "Create Group",
};

const CreateGroupPage = () => {
  return (
    <>
      <CreateGroup />
    </>
  );
};

export default CreateGroupPage;
