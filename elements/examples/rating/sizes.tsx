import { Rating } from "@/components/tailkits/ui/rating";

export function RatingSizes() {
  return (
    <div className="grid justify-items-start gap-3">
      <Rating value={4} size="sm" />
      <Rating value={4} />
      <Rating value={3} size="lg" />
    </div>
  );
}
