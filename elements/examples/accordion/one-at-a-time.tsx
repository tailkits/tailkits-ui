import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/tailkits/ui/accordion";

export function AccordionOneAtATime() {
  return (
    <Accordion className="max-w-xl">
      <AccordionItem name="accordion-plan" open>
        <AccordionTrigger>What is in the Solo plan?</AccordionTrigger>
        <AccordionContent>
          Every section, template and element, for one person and every project of theirs.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem name="accordion-plan">
        <AccordionTrigger>What does the Team plan add?</AccordionTrigger>
        <AccordionContent>Up to ten people on one account.</AccordionContent>
      </AccordionItem>
      <AccordionItem name="accordion-plan">
        <AccordionTrigger>Can I change plans later?</AccordionTrigger>
        <AccordionContent>At any time, from your account page.</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
