"use client";

import { FileIcon } from "@/assets/icons";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Send, Upload, X } from "lucide-react";
import {
  ChangeEvent,
  Dispatch,
  FormEventHandler,
  SetStateAction,
  useRef,
} from "react";
import { useFormContext } from "react-hook-form";

const SendFilesForm = ({
  files,
  setFiles,
  open,
  handleDialogOpenChange,
  onSubmit,
  isSubmitting,
}: {
  files: File[] | [];
  setFiles: Dispatch<SetStateAction<[] | File[]>>;
  open: boolean;
  handleDialogOpenChange: () => void;
  onSubmit: FormEventHandler<HTMLFormElement>;
  isSubmitting: boolean;
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { register } = useFormContext();

  const handleSelectFiles = (e: ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = e.currentTarget.files ? e.currentTarget.files : [];
    setFiles((prev) => [...prev, ...selectedFiles]);
  };

  const handleRemoveFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <>
      <Dialog
        open={open}
        onOpenChange={() => {
          handleDialogOpenChange();
          setFiles([]);
        }}
      >
        <DialogTrigger
          render={
            <Button
              type="button"
              className="p-4 shadow-sm bg-slate-50 hover:bg-slate-100 text-black"
            >
              <Upload />
            </Button>
          }
        />

        <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-hidden sm:max-w-sm">
          <form
            className="min-w-0"
            onSubmit={(event) => {
              event.stopPropagation();
              onSubmit(event);
            }}
          >
            <DialogHeader>
              <DialogTitle>Send File</DialogTitle>
            </DialogHeader>

            <div className="py-4 px-2 flex flex-col gap-3 max-h-50 overflow-y-auto scrollbar-none">
              {files.map((file, i) => (
                <div
                  key={i}
                  className="relative w-full flex items-center gap-2 border p-1 rounded-lg"
                >
                  <FileIcon fileType={file.type} />
                  <div>
                    <div className="max-w-70 text-wrap wrap-break-word line-clamp-2">
                      {file.name}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {file.size > 1024 * 1024
                        ? `${(file.size / (1024 * 1024)).toFixed(2)} MB`
                        : `${(file.size / 1024).toFixed(2)} KB`}
                    </div>
                  </div>
                  <span
                    onClick={() => handleRemoveFile(i)}
                    className="absolute -top-1.5 -right-1.5 p-0.5 text-white cursor-pointer rounded-full shadow-xl bg-red-500 hover:bg-red-600"
                  >
                    <X size={15} />
                  </span>
                </div>
              ))}
            </div>

            <DialogFooter className="min-w-0 flex-row items-end gap-2">
              <input
                ref={fileInputRef}
                type="file"
                multiple
                onChange={handleSelectFiles}
                className="hidden"
              />
              <Button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="shrink-0 p-4 shadow-sm bg-slate-50 hover:bg-slate-100 text-black"
              >
                <Upload />
              </Button>

              <textarea
                {...register("content")}
                id="message"
                placeholder="Message"
                className="min-w-0 max-w-full flex-1 wrap-break-word shadow-sm py-1.5 px-2 border rounded-lg text-sm focus:border-green-200 focus:outline-none focus:ring-3 focus:ring-green-200 max-h-40 field-sizing-content resize-none overflow-y-auto scrollbar-thin"
              />

              <Button
                type="submit"
                disabled={isSubmitting}
                className="shrink-0 p-4 shadow-sm bg-green-600 text-white hover:bg-green-700"
              >
                <Send />
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default SendFilesForm;
