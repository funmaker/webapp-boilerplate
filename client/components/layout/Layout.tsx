import React from "react";
import { alpha, Backdrop, CircularProgress, Container, css, keyframes, Paper, styled } from "@mui/material";
import { transientOptions } from "../../helpers/utils";
import usePageData from "../../hooks/usePageData";
import ErrorPage from "../../routes/ErrorPage";
import StaticAsset from "../StaticAsset";
import SideBar from "./SideBar";

interface LayoutProps {
  thin?: boolean;
  sidebar?: React.ReactNode;
  children: React.ReactNode;
}

export default function Layout({ thin = false, sidebar = !thin, children }: LayoutProps) {
  const { pageError, fetching } = usePageData(false);
  
  let content;
  if(pageError) {
    content = <ErrorPage error={pageError} backLink="/" />;
  } else {
    content = <>
      {children}
      <StyledBackdrop open={fetching} $delayed={fetching}>
        <CircularProgress />
      </StyledBackdrop>
    </>; // eslint-disable-line @stylistic/jsx-closing-tag-location
  }
  
  if(thin) {
    return (
      <Container maxWidth="sm">
        <Logo name="logo" width={418} height="auto" />
        <ThinPaper>{content}</ThinPaper>
      </Container>
    );
  } else if(!sidebar) {
    return content;
  } else {
    return (
      <StyledLayout>
        <SideBar>{sidebar === true ? undefined : sidebar}</SideBar>
        <ContentWrap>
          {content}
        </ContentWrap>
        
        <StyledBubbles>
          <StyledBubble />
          <StyledBubble />
          <StyledBubble />
          <StyledBubble />
          <StyledBubble />
          <StyledBubble />
          <StyledBubble />
          <StyledBubble />
          <StyledBubble />
          <StyledBubble />
        </StyledBubbles>
      </StyledLayout>
    );
  }
}

const StyledLayout = styled("div", transientOptions)`
  position: relative;
  min-height: 100%;
  z-index: 0;
  justify-content: stretch;
  display: flex;
`;

const Logo = styled(StaticAsset)`
  display: block;
  margin: 6rem auto 6rem;
`;

const ContentWrap = styled("div")`
  flex: 1;
  padding: 2rem 0;
  overflow: hidden auto;
`;

const StyledBackdrop = styled(Backdrop, transientOptions)<{ $delayed: boolean }>`
  ${props => props.$delayed && css`
    transition-delay: 500ms !important;
  `}
`;

const ThinPaper = styled(Paper)`
  margin-top: 2rem;
  padding: 2rem;
`;

const StyledBubbles = styled("div")`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  z-index: -1;
  pointer-events: none;
`;

const bubbleAnim = keyframes`
  0%   { transform: translateY(0); }
  100% { transform: translateY(-130vh) rotate(600deg); }
`;

const StyledBubble = styled("div")`
  position: absolute;
  display: block;
  width: 40px;
  height: 40px;
  background-color: ${({ theme }) => alpha(theme.palette.text.primary, 0.8)};
  opacity: 0.15;
  bottom: -160px;
  animation: ${bubbleAnim} 25s infinite;
  transition-timing-function: linear;
  
  &:nth-of-type(1) {
    left: 10%;
  }
  
  &:nth-of-type(2) {
    left: 20%;
    width: 80px;
    height: 80px;
    animation-delay: 2s;
    animation-duration: 17s;
  }
  
  &:nth-of-type(3) {
    left: 25%;
    animation-delay: 4s;
  }
  
  &:nth-of-type(4) {
    left: 40%;
    width: 60px;
    height: 60px;
    animation-duration: 22s;
    opacity: 0.25;
  }
  
  &:nth-of-type(5) {
    left: 70%;
  }
  
  &:nth-of-type(6) {
    left: 80%;
    width: 120px;
    height: 120px;
    animation-delay: 3s;
    opacity: 0.2;
  }
  
  &:nth-of-type(7) {
    left: 32%;
    width: 160px;
    height: 160px;
    animation-delay: 7s;
  }
  
  &:nth-of-type(8) {
    left: 55%;
    width: 20px;
    height: 20px;
    animation-delay: 15s;
    animation-duration: 40s;
  }
  
  &:nth-of-type(9) {
    left: 25%;
    width: 10px;
    height: 10px;
    animation-delay: 2s;
    animation-duration: 40s;
    opacity: 0.30;
  }
  
  &:nth-of-type(10) {
    left: 90%;
    width: 160px;
    height: 160px;
    animation-delay: 11s;
  }
`;

