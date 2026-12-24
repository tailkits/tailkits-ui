import { CodeField } from "@/components/tailkits/ui/code-field";
import { FieldError } from "@/components/tailkits/ui/field";

export function CodeFieldWrong() {
  return (
    <div className="grid max-w-full gap-1.5">
      <CodeField label="Code" defaultValue="482917" invalid aria-describedby="code-wrong-error" />
      <FieldError id="code-wrong-error">That code has expired. Ask for a new one.</FieldError>
    </div>
  );
}
