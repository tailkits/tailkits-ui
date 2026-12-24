import { Kbd } from "@/components/tailkits/ui/kbd";

export function KbdList() {
  return (
    <dl className="grid w-full max-w-xs gap-2.5 text-sm/5">
      <div className="flex items-center justify-between gap-3">
        <dt className="text-muted-foreground">Search</dt>
        <dd className="flex gap-1">
          <Kbd>⌘</Kbd>
          <Kbd>K</Kbd>
        </dd>
      </div>
      <div className="flex items-center justify-between gap-3">
        <dt className="text-muted-foreground">Copy the code</dt>
        <dd className="flex gap-1">
          <Kbd>⌘</Kbd>
          <Kbd>Shift</Kbd>
          <Kbd>C</Kbd>
        </dd>
      </div>
      <div className="flex items-center justify-between gap-3">
        <dt className="text-muted-foreground">Close</dt>
        <dd>
          <Kbd>Esc</Kbd>
        </dd>
      </div>
    </dl>
  );
}
