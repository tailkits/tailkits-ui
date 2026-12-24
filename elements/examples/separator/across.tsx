import { Separator } from "@/components/tailkits/ui/separator";

export function SeparatorAcross() {
  return (
    <div className="grid w-full max-w-sm gap-4 text-sm/5">
      <p className="font-medium text-foreground">Tailkits UI</p>
      <Separator />
      <p className="text-muted-foreground">
        Sections, templates and the small parts they are built from.
      </p>
    </div>
  );
}
