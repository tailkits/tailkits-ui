import * as React from "react";
import { cn } from "@/lib/utils";

const star = "m12 3.6 2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.2-4.1 5.8-.8L12 3.6z";

const sizes = {
  sm: "[&_svg]:size-3.5",
  md: "[&_svg]:size-4",
  lg: "[&_svg]:size-5",
};

/** Stars in ink, read as one picture ("Rated 4.9 out of 5"). The value is rounded to whole stars. */
export function Rating({
  value,
  max = 5,
  size = "md",
  className,
  ...props
}: Omit<React.ComponentProps<"span">, "children"> & { value: number; max?: number; size?: keyof typeof sizes }) {
  const full = Math.round(value);
  return (
    <span role="img" aria-label={`Rated ${value} out of ${max}`} className={cn("inline-flex shrink-0 gap-0.5", sizes[size], className)} {...props}>
      {Array.from({ length: max }, (_, i) => (
        <svg key={i} aria-hidden="true" viewBox="0 0 24 24" className={i < full ? "fill-foreground" : "fill-foreground/24"}>
          <path d={star} />
        </svg>
      ))}
    </span>
  );
}

/** Stars to choose from: a row of radio buttons, so the arrow keys and a form both work. */
export function RatingInput({
  name,
  label = "Your rating",
  max = 5,
  defaultValue,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children" | "defaultValue"> & { name: string; label?: string; max?: number; defaultValue?: number }) {
  return (
    <div role="radiogroup" aria-label={label} className={cn("inline-flex", className)} {...props}>
      {Array.from({ length: max }, (_, i) => (
        <label
          key={i}
          className="cursor-pointer rounded-sm p-0.5 text-foreground/24 outline-offset-1 outline-ring hover:text-foreground/50 has-checked:text-foreground has-focus-visible:outline-2 has-[~label_input:checked]:text-foreground"
        >
          <input
            type="radio"
            name={name}
            value={i + 1}
            defaultChecked={defaultValue === i + 1}
            aria-label={`${i + 1} out of ${max}`}
            className="sr-only"
          />
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6 fill-current">
            <path d={star} />
          </svg>
        </label>
      ))}
    </div>
  );
}
