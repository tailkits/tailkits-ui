import { Button } from "@/components/tailkits/ui/button";
import {
  Dialog,
  DialogActions,
  DialogClose,
  DialogHeader,
  DialogText,
  DialogTitle,
} from "@/components/tailkits/ui/dialog";

export function DialogToConfirm() {
  return (
    <>
      <Button variant="secondary" data-opens="dialog-delete">
        Delete token
      </Button>
      <Dialog id="dialog-delete" className="max-w-100">
        <DialogHeader>
          <DialogTitle>Delete this token?</DialogTitle>
          <DialogText>Projects that use it stop working at once. This cannot be undone.</DialogText>
        </DialogHeader>
        <DialogActions>
          <Button variant="secondary" data-closes="">
            Keep it
          </Button>
          <Button variant="danger" data-closes="delete">
            Delete token
          </Button>
        </DialogActions>
        <DialogClose />
      </Dialog>
    </>
  );
}
