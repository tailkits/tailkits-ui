import { Rating } from "@/components/tailkits/ui/rating";

export function RatingWithFigure() {
  return (
    <div className="flex items-center gap-1.5">
      <Rating value={4.9} />
      <span className="ml-1.5 text-sm/5 font-semibold text-foreground tabular-nums">4.9</span>
      <span className="text-sm/5 text-muted-foreground">128 reviews</span>
    </div>
  );
}
