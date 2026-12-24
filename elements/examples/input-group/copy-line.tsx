import { InputGroup, InputGroupCopy } from "@/components/tailkits/ui/input-group";

export function InputGroupCopyLine() {
  return (
    <div className="grid w-full max-w-sm gap-1.5">
      <p className="text-sm/5 font-medium text-foreground">Install</p>
      <InputGroup className="py-1.5">
        <code
          data-copy-text=""
          className="min-w-0 flex-auto truncate font-mono text-sm/5 font-medium"
        >
          npx shadcn add @tailkits/dialog
        </code>
        <InputGroupCopy />
      </InputGroup>
    </div>
  );
}
