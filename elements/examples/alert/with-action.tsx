import { Alert, AlertText, AlertTitle } from "@/components/tailkits/ui/alert";
import { Button } from "@/components/tailkits/ui/button";

export function AlertWithAction() {
  return (
    <Alert className="w-full max-w-md">
      <AlertTitle>A new version is ready</AlertTitle>
      <AlertText>Reload to get version 2.4.</AlertText>
      <Button variant="secondary" size="sm" className="mt-2 justify-self-start">
        Reload
      </Button>
    </Alert>
  );
}
