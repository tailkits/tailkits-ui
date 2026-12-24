import { CodeField } from "@/components/tailkits/ui/code-field";

export function CodeFieldFourDigits() {
  return (
    <div className="flex flex-wrap items-end gap-6">
      <CodeField length={4} split={0} label="PIN" />
      <CodeField length={4} split={0} label="PIN, switched off" defaultValue="20" disabled />
    </div>
  );
}
