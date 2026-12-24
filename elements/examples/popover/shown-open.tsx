import { Share, Star } from "lucide-react";
import { Avatar } from "@/components/tailkits/ui/avatar";
import { Badge } from "@/components/tailkits/ui/badge";
import { Button } from "@/components/tailkits/ui/button";
import { InputGroup, InputGroupCopy } from "@/components/tailkits/ui/input-group";
import { Popover, PopoverText, PopoverTitle } from "@/components/tailkits/ui/popover";
import { Switch, SwitchRow } from "@/components/tailkits/ui/switch";

export function PopoverShownOpen() {
  return (
    <div className="flex flex-wrap items-start justify-center gap-6">
      <Popover id="popover-open-share" open className="w-82">
        <div className="grid gap-0.5">
          <PopoverTitle>Share this page</PopoverTitle>
          <PopoverText>Anyone with the link can look at it.</PopoverText>
        </div>
        <InputGroup className="py-1.5">
          <code className="min-w-0 flex-auto truncate font-mono text-sm/5 font-medium">
            tailkits.com/s/linden-7f2k
          </code>
          <InputGroupCopy text="tailkits.com/s/linden-7f2k" />
        </InputGroup>
        <SwitchRow className="-mb-3">
          <span className="grid min-w-0 gap-0.5 text-sm/5">
            <span className="font-medium text-foreground">Let people comment</span>
            <span className="text-muted-foreground">Notes show beside the page.</span>
          </span>
          <Switch defaultChecked />
        </SwitchRow>
      </Popover>
      <Popover id="popover-open-maker" open>
        <div className="flex items-center gap-3">
          <Avatar tone={2} aria-hidden="true">
            LU
          </Avatar>
          <div className="grid min-w-0">
            <PopoverTitle>Lumen UI</PopoverTitle>
            <span className="text-sm/5 text-tk-faint">Maker since 2024</span>
          </div>
          <Button variant="secondary" size="sm" className="ml-auto">
            Follow
          </Button>
        </div>
        <PopoverText>
          Templates and sections for product sites, made by a team of three.
        </PopoverText>
        <div className="flex gap-2">
          <Badge variant="muted" size="sm">
            12 products
          </Badge>
          <Badge variant="muted" size="sm">
            <Star />
            4.9
          </Badge>
        </div>
      </Popover>
    </div>
  );
}
