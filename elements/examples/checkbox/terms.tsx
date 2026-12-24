import { Checkbox, CheckboxLabel } from "@/components/tailkits/ui/checkbox";

export function CheckboxTerms() {
  return (
    <CheckboxLabel>
      <Checkbox className="mt-px" name="terms" required />
      <span>
        I agree to the{" "}
        <a href="#" className="underline underline-offset-[3px]">
          terms of use
        </a>
      </span>
    </CheckboxLabel>
  );
}
