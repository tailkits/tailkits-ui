import { CodeField } from "@/components/tailkits/ui/code-field";
import { Hint } from "@/components/tailkits/ui/field";

export function CodeFieldSixDigits() {
  return (
    <div className="grid max-w-full gap-1.5">
      <p id="code-email-label" className="text-sm/5 font-medium text-foreground">
        Code from your email
      </p>
      <CodeField
        name="code"
        label="Code from your email"
        defaultValue="482"
        aria-describedby="code-email-hint"
      />
      <Hint id="code-email-hint">We sent six digits to your inbox.</Hint>
    </div>
  );
}
