import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/tailkits/ui/accordion";

export function AccordionQuestions() {
  return (
    <Accordion className="max-w-xl">
      <AccordionItem open>
        <AccordionTrigger>Do the parts work without React?</AccordionTrigger>
        <AccordionContent>
          Yes. Each part is plain HTML with Tailwind classes, and the same part comes as a component
          for a React project.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem>
        <AccordionTrigger>Can I change the colours?</AccordionTrigger>
        <AccordionContent>
          Every colour is a token. Change the token and every part follows.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem>
        <AccordionTrigger>Is dark mode included?</AccordionTrigger>
        <AccordionContent>Each part is drawn for the light and the dark tokens.</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
