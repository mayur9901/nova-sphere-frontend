import { FileHeadphone, FileImage, FilePlay, FileText } from "lucide-react";

export const FileIcon = ({ fileType }: { fileType: string }) => {
  if (fileType.startsWith("image/")) {
    return <FileImage />;
  } else if (fileType.startsWith("video/")) {
    return <FilePlay />;
  } else if (fileType.startsWith("audio/")) {
    return <FileHeadphone />;
  } else {
    return <FileText />;
  }
};
