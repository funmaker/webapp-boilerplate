import { styled, Typography, TypographyProps } from "@mui/material";
import React from "react";

export interface PageHeaderProps {
  header: string;
  subheader?: string;
  headerVariant?: TypographyProps["variant"];
  subheaderVariant?: TypographyProps["variant"];
  className?: string;
}

export default function PageHeader({ header, subheader, headerVariant = "h3", subheaderVariant = "subtitle1", className }: PageHeaderProps) {
  return (
    <>
      <StyledHeader variant={headerVariant} className={className}>{header}</StyledHeader>
      {subheader && <StyledSubHeader variant={subheaderVariant} className={className}>{subheader}</StyledSubHeader>}
    </>
  );
}

export const StyledHeader = styled(Typography)`
  margin-bottom: 1rem;
`;

export const StyledSubHeader = styled(Typography)`
  margin-top: -0.25rem;
  margin-bottom: 1rem;
`;
