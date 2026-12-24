import { Field, Label } from "@/components/tailkits/ui/field";
import { Textarea } from "@/components/tailkits/ui/textarea";

export function TextareaFilled() {
  return (
    <Field className="w-full max-w-sm">
      <Label htmlFor="textarea-about">About the product</Label>
      <Textarea
        id="textarea-about"
        defaultValue={
          "Lumen UI is a set of sections for product sites.\nIt comes as plain HTML and as React.\nEvery colour is a token.\nDark mode is included."
        }
      />
    </Field>
  );
}
