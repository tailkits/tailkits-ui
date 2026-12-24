import { Button } from "@/components/tailkits/ui/button";
import {
  Dialog,
  DialogActions,
  DialogClose,
  DialogHeader,
  DialogText,
  DialogTitle,
} from "@/components/tailkits/ui/dialog";
import { Field, Label } from "@/components/tailkits/ui/field";
import { Input } from "@/components/tailkits/ui/input";
import { Select } from "@/components/tailkits/ui/select";

export function DialogWithForm() {
  return (
    <>
      <Button data-opens="dialog-invite">Invite a teammate</Button>
      <Dialog id="dialog-invite">
        <DialogHeader>
          <DialogTitle>Invite a teammate</DialogTitle>
          <DialogText>They get an email with a link that works for seven days.</DialogText>
        </DialogHeader>
        <form method="dialog" className="grid gap-5">
          <div className="grid gap-3.5">
            <Field>
              <Label htmlFor="dialog-invite-email">Email</Label>
              <Input
                id="dialog-invite-email"
                type="email"
                name="email"
                placeholder="name@company.com"
              />
            </Field>
            <Field>
              <Label htmlFor="dialog-invite-role">Role</Label>
              <Select id="dialog-invite-role" name="role">
                <option>Member</option>
                <option>Admin</option>
                <option>Billing only</option>
              </Select>
            </Field>
          </div>
          <DialogActions>
            <Button type="button" variant="secondary" data-closes="">
              Cancel
            </Button>
            <Button type="submit">Send invite</Button>
          </DialogActions>
        </form>
        <DialogClose />
      </Dialog>
    </>
  );
}
