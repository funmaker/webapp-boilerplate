import React from "react";
import { Backdrop, BackdropProps, CircularProgress, css, styled } from "@mui/material";
import { transientOptions } from "../helpers/utils";

export default function InnerBackdrop({ children, open, ...rest }: BackdropProps) {
  children ??= <CircularProgress size="2rem" />;
  
  return <StyledInnerBackdrop open={open} $delayed={open} {...rest}>{children}</StyledInnerBackdrop>;
}

// Delays only showing (like Layout's backdrop), so quick loads don't flash it; hiding is immediate
const StyledInnerBackdrop = styled(Backdrop, transientOptions)<{ $delayed: boolean }>`
  position: absolute;
  
  ${props => props.$delayed && css`
    transition-delay: 500ms !important;
  `}
`;
