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

export function DialogShownOpen() {
  return (
    <div className="grid w-full max-w-3xl items-center gap-4 rounded-[calc(var(--radius)*1.4)] bg-black/70 p-6 md:grid-cols-[1.1fr_1fr]">
      <Dialog id="dialog-open-invite" open inert className="static w-full">
        <DialogHeader>
          <DialogTitle>Invite a teammate</DialogTitle>
          <DialogText>They get an email with a link that works for seven days.</DialogText>
        </DialogHeader>
        <div className="grid gap-3.5">
          <Field>
            <Label htmlFor="dialog-open-email">Email</Label>
            <Input id="dialog-open-email" type="email" placeholder="name@company.com" />
          </Field>
          <Field>
            <Label htmlFor="dialog-open-role">Role</Label>
            <Select id="dialog-open-role">
              <option>Member</option>
              <option>Admin</option>
            </Select>
          </Field>
        </div>
        <DialogActions>
          <Button variant="secondary">Cancel</Button>
          <Button>Send invite</Button>
        </DialogActions>
        <DialogClose />
      </Dialog>
      <Dialog id="dialog-open-delete" open inert className="static w-full max-w-100">
        <DialogHeader>
          <DialogTitle>Delete this token?</DialogTitle>
          <DialogText>Projects that use it stop working at once. This cannot be undone.</DialogText>
        </DialogHeader>
        <DialogActions>
          <Button variant="secondary">Keep it</Button>
          <Button variant="danger">Delete token</Button>
        </DialogActions>
        <DialogClose />
      </Dialog>
    </div>
  );
}
