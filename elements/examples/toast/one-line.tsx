import { Check, Trash2 } from "lucide-react";
import { Spinner } from "@/components/tailkits/ui/spinner";
import { ToastLine } from "@/components/tailkits/ui/toast";

export function ToastOneLine() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <ToastLine id="toast-line-copied" open>
        <Check aria-hidden="true" />
        Link copied
      </ToastLine>
      <ToastLine id="toast-line-removed" open>
        <Trash2 aria-hidden="true" />
        Section removed
        <button
          type="button"
          className="ml-1.5 cursor-pointer font-semibold underline underline-offset-[3px]"
        >
          Undo
        </button>
      </ToastLine>
      <ToastLine id="toast-line-sending" open>
        <Spinner label="Sending" className="size-4" />
        Sending logo.svg
      </ToastLine>
    </div>
  );
}
