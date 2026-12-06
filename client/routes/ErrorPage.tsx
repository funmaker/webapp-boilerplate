import React from "react";
import { Button, styled } from "@mui/material";
import { ClientError } from "../helpers/clientError";
import Link from "../components/Link";
import StaticAsset from "../components/StaticAsset";

interface PageErrorProps {
  error: ClientError;
  backLink?: string;
  backLabel?: string;
}

export default function ErrorPage({ error, backLink = "~/", backLabel = "Home Page" }: PageErrorProps) {
  return (
    <StyledPageError className="PageError">
      <StaticAsset name="logo" width={256} height="auto" />
      <p>{error.message}</p>
      <Button component={Link} to={backLink} noMui variant="contained" size="large">Go back to: {backLabel}</Button>
    </StyledPageError>
  );
}

const StyledPageError = styled("div")`
  display: flex;
  flex-direction: column;
  height: 100%;
  align-items: center;
  justify-content: center;
  gap: 2rem;
`;
