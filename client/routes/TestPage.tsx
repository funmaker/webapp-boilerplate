import React, { useCallback } from "react";
import { Button, Container, Paper, PaperProps, styled, Typography } from "@mui/material";
import { toast } from "react-toastify";
import PageHeader from "../components/layout/PageHeader";
import AsyncButton from "../components/AsyncButton";
import ConfirmDialog from "../components/ConfirmDialog";
import EmailLink from "../components/EmailLink";
import Link from "../components/Link";
import SSRCurtain from "../components/SSRCurtain";
import StaticAsset from "../components/StaticAsset";
import useOpen from "../hooks/useOpen";

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export default function TestPage() {
  return (
    <StyledTestPage maxWidth="lg">
      <PageHeader header="Test Page" subheader="Web design is my passion." />
      
      <BrandingSection />
      <ButtonsSection />
      <LinksSection />
      <TypographySection />
      <MiscSection />
    </StyledTestPage>
  );
}

function BrandingSection() {
  return (
    <Section title="Logo, StaticAsset, PageHeader">
      <Typography variant="subtitle1">Logo</Typography>
      <StaticAsset name="logo" />
      
      <Typography variant="subtitle1">Logo small</Typography>
      <StaticAsset name="logoSmall" />
      
      <Typography variant="subtitle1">Placeholders</Typography>
      <Row>
        <StaticAsset width={64} height={128} alt="High" />
        <StaticAsset width={128} height={64} alt="Wide" />
        <StaticAsset width={64} height={64} alt="Square" />
      </Row>
    </Section>
  );
}

function ButtonsSection() {
  const { open, onOpen, onClose } = useOpen();
  
  const onAsyncClick = useCallback(() => sleep(1500), []);
  const onConfirm = useCallback(async () => {
    await sleep(1000);
    toast.success("Confirmed.");
  }, []);
  
  return (
    <Section title="AsyncButton, ConfirmDialog, DialogCloseButton">
      <Row>
        <AsyncButton variant="contained" onClick={onAsyncClick}>AsyncButton (1.5s)</AsyncButton>
        <AsyncButton variant="outlined" onClick={onAsyncClick}>Outlined</AsyncButton>
        <AsyncButton variant="text" color="secondary" onClick={onAsyncClick}>Secondary text</AsyncButton>
        <AsyncButton variant="contained" loading>Always loading</AsyncButton>
        <Button variant="outlined" color="error" onClick={onOpen}>Open ConfirmDialog</Button>
      </Row>
      <Typography variant="body2" color="text.secondary">The popup&apos;s close icon is a DialogCloseButton.</Typography>
      
      <ConfirmDialog open={open}
                     onClose={onClose}
                     onConfirm={onConfirm}
                     confirmText="Delete"
                     confirmColor="error"
                     header="ConfirmDialog"
                     content={<Typography>Confirming waits a second, then closes the popup.</Typography>} />
    </Section>
  );
}

function LinksSection() {
  return (
    <Section title="Link, EmailLink">
      <Row>
        <Link to="~/">Internal link</Link>
        <Link to="https://mui.com" external>External link</Link>
        {/* base64 of hello@example.com, decoded in the browser to keep it from scrapers */}
        <EmailLink address="aGVsbG9AZXhhbXBsZS5jb20=" />
      </Row>
    </Section>
  );
}

function TypographySection() {
  return (
    <Section title="Typography">
      <Typography variant="h1">Header H1</Typography>
      <Typography variant="h2">Header H2</Typography>
      <Typography variant="h3">Header H3</Typography>
      <Typography variant="h4">Header H4</Typography>
      <Typography variant="h5">Header H5</Typography>
      <Typography variant="h6">Header H6</Typography>
      <Typography variant="body1">Body 1</Typography>
      <Typography variant="body2">Body 2</Typography>
      <Typography variant="subtitle1">Subtitle 1</Typography>
      <Typography variant="subtitle2">Subtitle 2</Typography>
      <Typography variant="caption">Caption</Typography>
      <Typography variant="button">Button</Typography>
    </Section>
  );
}

function MiscSection() {
  return (
    <Section title="Miscellaneous">
      <SSRCurtain>
        <Typography>Rendered only in the browser (SSRCurtain).</Typography>
      </SSRCurtain>
      <Typography variant="body2" color="text.secondary">Layout and SideBar wrap this page.</Typography>
    </Section>
  );
}

interface SectionProps extends PaperProps {
  title: string;
  children: React.ReactNode;
}

function Section({ title, children, ...rest }: SectionProps) {
  return (
    <StyledSection {...rest}>
      <Typography variant="h5" component="h2">{title}</Typography>
      {children}
    </StyledSection>
  );
}

const StyledTestPage = styled(Container)`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const StyledSection = styled(Paper)`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1rem;
`;

const Row = styled("div")`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem;
`;

