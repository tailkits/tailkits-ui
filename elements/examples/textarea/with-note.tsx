import { Field, Hint, Label } from "@/components/tailkits/ui/field";
import { Textarea } from "@/components/tailkits/ui/textarea";

export function TextareaWithNote() {
  return (
    <Field className="w-full max-w-sm">
      <Label htmlFor="textarea-message">Message</Label>
      <Textarea
        id="textarea-message"
        placeholder="What are you building?"
        aria-describedby="textarea-message-hint"
      />
      <Hint id="textarea-message-hint">Plain text. Links are fine.</Hint>
    </Field>
  );
}
