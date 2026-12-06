import React, { useCallback } from "react";
import { Button, ButtonProps, Dialog, DialogActions, DialogContent, DialogProps, DialogTitle } from "@mui/material";
import AsyncButton from "./AsyncButton";
import DialogCloseButton from "./DialogCloseButton";

interface ConfirmDialogProps extends Omit<DialogProps, "children" | "content" | "onClose"> {
  onClose?: () => void;
  onConfirm?: () => Promise<void> | void;
  confirmText?: React.ReactNode;
  confirmColor?: ButtonProps["color"];
  header?: React.ReactNode;
  content?: React.ReactNode;
}

export default function ConfirmDialog({ onClose, onConfirm, confirmText = "Confirm", confirmColor = "primary", header, content, ...rest }: ConfirmDialogProps) {
  const onConfirmClick = useCallback(async () => {
    await onConfirm?.();
    onClose?.();
  }, [onClose, onConfirm]);
  
  return (
    <Dialog {...rest} onClose={onClose}>
      <DialogTitle>
        {header}
        <DialogCloseButton onClick={onClose} />
      </DialogTitle>
      <DialogContent>{content}</DialogContent>
      <DialogActions>
        <Button color="secondary" onClick={onClose}>Cancel</Button>
        <AsyncButton variant="contained" color={confirmColor} onClick={onConfirmClick}>{confirmText}</AsyncButton>
      </DialogActions>
    </Dialog>
  );
}
