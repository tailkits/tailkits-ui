import * as React from "react";
import { cn } from "@/lib/utils";

const sizes = {
  xs: "size-6 text-[10px]",
  sm: "size-8 text-xs",
  md: "size-10 text-sm",
  lg: "size-14 text-lg",
};

const tones = {
  1: "bg-tk-av-1",
  2: "bg-tk-av-2",
  3: "bg-tk-av-3",
};

/** Initials on one of three fills, or a picture (AvatarImage inside). 24, 32, 40 or 56px. */
export function Avatar({
  size = "md",
  tone = 1,
  className,
  ...props
}: React.ComponentProps<"span"> & { size?: keyof typeof sizes; tone?: keyof typeof tones }) {
  return (
    <span
      className={cn(
        "inline-grid shrink-0 place-items-center overflow-hidden rounded-full leading-none font-semibold text-foreground shadow-[0_0_0_1px_var(--border)]",
        sizes[size],
        tones[tone],
        className,
      )}
      {...props}
    />
  );
}

export function AvatarImage({ className, alt = "", ...props }: React.ComponentProps<"img">) {
  return <img alt={alt} decoding="async" className={cn("size-full object-cover", className)} {...props} />;
}

/** Avatars that overlap, each with a ring in the colour of the ground (--background; on a card, set [--avatar-ring:var(--card)]). */
export function AvatarGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("flex items-center pl-1.5 *:-ml-1.5 *:shadow-[0_0_0_1.5px_var(--avatar-ring,var(--background))]", className)}
      {...props}
    />
  );
}
