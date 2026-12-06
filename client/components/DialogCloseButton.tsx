import { IconButton, IconButtonProps, styled } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import React from "react";

export default function DialogCloseButton(props: IconButtonProps) {
  return <StyledCloseButton {...props}><CloseIcon /></StyledCloseButton>;
}

const StyledCloseButton = styled(IconButton)`
  position: absolute;
  top: 0.5em;
  right: 0.5em;
`;
