import { Share } from "lucide-react";
import { Button } from "@/components/tailkits/ui/button";
import { InputGroup, InputGroupCopy } from "@/components/tailkits/ui/input-group";
import { Popover, PopoverText, PopoverTitle } from "@/components/tailkits/ui/popover";
import { Switch, SwitchRow } from "@/components/tailkits/ui/switch";

export function PopoverShare() {
  return (
    <>
      <Button variant="secondary" popoverTarget="popover-share">
        <Share />
        Share
      </Button>
      <Popover id="popover-share" aria-label="Share this page" className="w-82">
        <div className="grid gap-0.5">
          <PopoverTitle>Share this page</PopoverTitle>
          <PopoverText>Anyone with the link can look at it.</PopoverText>
        </div>
        <InputGroup className="py-1.5">
          <code
            data-copy-text=""
            className="min-w-0 flex-auto truncate font-mono text-sm/5 font-medium"
          >
            tailkits.com/s/linden-7f2k
          </code>
          <InputGroupCopy />
        </InputGroup>
        <SwitchRow className="-mb-3">
          <span className="grid min-w-0 gap-0.5 text-sm/5">
            <span className="font-medium text-foreground">Let people comment</span>
            <span className="text-muted-foreground">Notes show beside the page.</span>
          </span>
          <Switch name="comments" defaultChecked />
        </SwitchRow>
      </Popover>
    </>
  );
}
