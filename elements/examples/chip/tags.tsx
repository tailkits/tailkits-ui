import { Chip } from "@/components/tailkits/ui/chip";

export function ChipTags() {
  return (
    <fieldset className="flex flex-wrap gap-2">
      <legend className="sr-only">Built with</legend>
      <Chip name="chip-stack" value="astro">
        Astro
      </Chip>
      <Chip name="chip-stack" value="next" defaultChecked>
        Next.js
      </Chip>
      <Chip name="chip-stack" value="shadcn" defaultChecked>
        shadcn/ui
      </Chip>
      <Chip name="chip-stack" value="tailwind">
        Tailwind v4
      </Chip>
      <Chip name="chip-stack" value="dark" disabled>
        Dark mode
      </Chip>
    </fieldset>
  );
}
