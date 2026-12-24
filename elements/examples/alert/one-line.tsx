import { Alert, AlertTitle } from "@/components/tailkits/ui/alert";

export function AlertOneLine() {
  return (
    <Alert variant="success" className="w-full max-w-md">
      <AlertTitle>Changes saved</AlertTitle>
    </Alert>
  );
}
