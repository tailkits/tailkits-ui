import { RatingInput } from "@/components/tailkits/ui/rating";

export function RatingToChoose() {
  return (
    <div className="grid justify-items-start gap-2">
      <p className="text-sm/5 font-medium text-foreground">How was the template?</p>
      <RatingInput name="rating-template" label="How was the template?" defaultValue={4} />
    </div>
  );
}
