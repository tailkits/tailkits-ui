import { Alert, AlertText, AlertTitle } from "@/components/tailkits/ui/alert";

export function AlertKinds() {
  return (
    <div className="grid w-full max-w-md gap-3">
      <Alert>
        <AlertTitle>Your draft is saved</AlertTitle>
        <AlertText>It stays on this device until you send it.</AlertText>
      </Alert>
      <Alert variant="success">
        <AlertTitle>Payment received</AlertTitle>
        <AlertText>A receipt is on its way to your inbox.</AlertText>
      </Alert>
      <Alert variant="error">
        <AlertTitle>The address did not answer</AlertTitle>
        <AlertText>Check the spelling, or paste the full address with https://</AlertText>
      </Alert>
    </div>
  );
}
