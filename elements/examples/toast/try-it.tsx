import { Check } from "lucide-react";
import { Button } from "@/components/tailkits/ui/button";
import {
  Toast,
  ToastAction,
  ToastLine,
  ToastText,
  ToastTitle,
  Toaster,
} from "@/components/tailkits/ui/toast";

export function ToastTryIt() {
  return (
    <>
      <div className="flex flex-wrap justify-center gap-3">
        <Button data-toast="toast-saved">Save</Button>
        <Button variant="secondary" data-toast="toast-upload">
          Upload a large file
        </Button>
        <Button variant="secondary" data-toast="toast-copied">
          Copy the link
        </Button>
      </div>
      <Toaster>
        <Toast id="toast-saved" variant="success">
          <ToastTitle>Changes saved</ToastTitle>
          <ToastText>Your profile is up to date.</ToastText>
        </Toast>
        <Toast id="toast-upload" variant="error" duration={0}>
          <ToastTitle>The upload stopped</ToastTitle>
          <ToastText>logo.svg is larger than 1 MB.</ToastText>
          <ToastAction>Try again</ToastAction>
        </Toast>
        <ToastLine id="toast-copied">
          <Check aria-hidden="true" />
          Link copied
        </ToastLine>
      </Toaster>
    </>
  );
}
