import { CreditCard, KeyRound, User } from "lucide-react";
import { Badge } from "@/components/tailkits/ui/badge";
import { ListLink } from "@/components/tailkits/ui/list-row";

export function ListRowLinks() {
  return (
    <nav aria-label="Account" className="grid w-60 max-w-full gap-0.5">
      <ListLink href="#" aria-current="page">
        <User />
        Account
      </ListLink>
      <ListLink href="#">
        <KeyRound />
        Token &amp; MCP
      </ListLink>
      <ListLink href="#">
        <CreditCard />
        Billing
        <Badge variant="accent" size="xs" className="ml-auto">
          Due
        </Badge>
      </ListLink>
    </nav>
  );
}
