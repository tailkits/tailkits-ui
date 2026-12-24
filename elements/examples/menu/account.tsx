import { ChevronDown, CreditCard, KeyRound, LogOut, User } from "lucide-react";
import { Avatar, AvatarImage } from "@/components/tailkits/ui/avatar";
import { Menu, MenuItem, MenuSeparator } from "@/components/tailkits/ui/menu";

export function MenuAccount() {
  return (
    <>
      <button
        type="button"
        popoverTarget="menu-account"
        aria-haspopup="menu"
        aria-label="Account"
        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-secondary py-1 pr-2 pl-1 text-muted-foreground shadow-[inset_0_0_0_1px_var(--tk-secondary-line)] outline-offset-2 outline-ring focus-visible:outline-2"
      >
        <Avatar size="sm">
          <AvatarImage
            src="https://tailkits.com/ui/v2/shots/av-mira-okafor.webp"
            width={240}
            height={240}
          />
        </Avatar>
        <ChevronDown aria-hidden="true" className="size-4" />
      </button>
      <Menu id="menu-account" align="end" className="w-54">
        <div className="flex items-center gap-2.5 px-3 pt-2 pb-2.5">
          <Avatar size="sm">
            <AvatarImage
              src="https://tailkits.com/ui/v2/shots/av-mira-okafor.webp"
              width={240}
              height={240}
            />
          </Avatar>
          <span className="grid min-w-0">
            <span className="text-sm/5 font-semibold text-foreground">Mira Okafor</span>
            <span className="text-xs/4 text-tk-faint">Team plan</span>
          </span>
        </div>
        <MenuSeparator />
        <MenuItem>
          <User />
          Account
        </MenuItem>
        <MenuItem>
          <KeyRound />
          Token &amp; MCP
        </MenuItem>
        <MenuItem>
          <CreditCard />
          Billing
        </MenuItem>
        <MenuSeparator />
        <MenuItem>
          <LogOut />
          Sign out
        </MenuItem>
      </Menu>
    </>
  );
}
