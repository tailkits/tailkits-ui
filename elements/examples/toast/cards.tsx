import { Toast, ToastAction, ToastText, ToastTitle } from "@/components/tailkits/ui/toast";

export function ToastCards() {
  return (
    <div className="flex w-full max-w-90 min-w-0 flex-col gap-4">
      <Toast id="toast-card-saved" variant="success" open>
        <ToastTitle>Changes saved</ToastTitle>
        <ToastText>Your profile is up to date.</ToastText>
      </Toast>
      <Toast id="toast-card-upload" variant="error" open>
        <ToastTitle>The upload stopped</ToastTitle>
        <ToastText>logo.svg is larger than 1 MB.</ToastText>
        <ToastAction>Try again</ToastAction>
      </Toast>
      <Toast id="toast-card-version" open>
        <ToastTitle>A new version is ready</ToastTitle>
        <ToastText>Reload to get version 2.4.</ToastText>
        <ToastAction>Reload</ToastAction>
      </Toast>
    </div>
  );
}
