import { Field, FieldError, Label } from "@/components/tailkits/ui/field";
import { Textarea } from "@/components/tailkits/ui/textarea";

export function TextareaInvalid() {
  return (
    <Field className="w-full max-w-sm">
      <Label htmlFor="textarea-reason">Reason for the refund</Label>
      <Textarea id="textarea-reason" aria-invalid="true" aria-describedby="textarea-reason-error" />
      <FieldError id="textarea-reason-error">Tell us in a sentence what went wrong.</FieldError>
    </Field>
  );
}
