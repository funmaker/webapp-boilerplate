import React, { useCallback } from "react";
import DashboardIcon from '@mui/icons-material/Dashboard';
import ReportIcon from '@mui/icons-material/Report';
import ScienceIcon from '@mui/icons-material/Science';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import { alpha, css, ListItemIcon, listItemIconClasses, ListItemText, ListSubheader, MenuItem, MenuList, styled, useColorScheme, MenuListProps } from "@mui/material";
import Link, { LinkProps } from "../Link";
import StaticAsset from "../StaticAsset";

interface SidebarProps extends MenuListProps {
  children?: React.ReactNode;
}

export default function SideBar({ children, ...rest }: SidebarProps) {
  const { mode, setMode } = useColorScheme();
  
  const onLightMode = useCallback(() => setMode("light"), [setMode]);
  const onDarkMode = useCallback(() => setMode("dark"), [setMode]);
  
  if(children) return <StyledMenuList disablePadding {...rest}>{children}</StyledMenuList>;
  else return (
    <StyledMenuList disablePadding {...rest}>
      <MenuHeader component={Link} noMui to="/">
        <StaticAsset name="logo" width="100%" height="auto" />
      </MenuHeader>
      <Section header="WebApp Boilerplate">
        <StyledNavItem component={Link} noMui nav to="/">
          <ListItemIcon><DashboardIcon fontSize="small" /></ListItemIcon>
          <ListItemText>Home Page</ListItemText>
        </StyledNavItem>
        <StyledNavItem component={Link} noMui nav to="/error">
          <ListItemIcon><ReportIcon fontSize="small" /></ListItemIcon>
          <ListItemText>Error Page</ListItemText>
        </StyledNavItem>
        <StyledNavItem component={Link} noMui nav to="/test">
          <ListItemIcon><ScienceIcon fontSize="small" /></ListItemIcon>
          <ListItemText>Test Page</ListItemText>
        </StyledNavItem>
      </Section>
      
      <Spacer />
      
      {mode === "dark" && (
        <StyledItem onClick={onLightMode}>
          <ListItemIcon><DarkModeIcon fontSize="small" /></ListItemIcon>
          <ListItemText>Light Mode</ListItemText>
        </StyledItem>
      )}
      {mode === "light" && (
        <StyledItem onClick={onDarkMode}>
          <ListItemIcon><LightModeIcon fontSize="small" /></ListItemIcon>
          <ListItemText>Dark Mode</ListItemText>
        </StyledItem>
      )}
    </StyledMenuList>
  );
}

const StyledMenuList = styled(MenuList)`
  width: 17rem;
  height: 100vh;
  position: sticky;
  overflow: hidden auto;
  top: 0;
  border-right: solid 1px ${({ theme }) => theme.palette.divider};
  background-color: ${({ theme }) => theme.palette.background.paper};
  display: flex;
  flex-direction: column;
`;

interface SidebarSectionProps extends React.ComponentProps<"div"> {
  header: string;
}

function Section({ header, children, ...rest }: SidebarSectionProps) {
  return (
    <div {...rest}>
      <MenuSubheader>{header}</MenuSubheader>
      {children}
    </div>
  );
}

const MenuHeader = styled(MenuItem)`
  border-bottom: solid 1px ${props => props.theme.palette.divider};
  padding: 1rem;
  align-items: center;
  font-weight: bold;
` as typeof MenuItem;

const MenuSubheader = styled(ListSubheader)(({ theme }) => css`
  background: ${theme.palette.background.paper};
  font-weight: bold;
  line-height: 2rem;
  user-select: none;
  margin-top: 1rem;
`);

const StyledItem = styled(MenuItem)`
  padding: 0.75rem 1rem;
`;

const StyledNavItem = styled(StyledItem)<{ component: typeof Link } & LinkProps>(({ theme }) => css`
  &.active {
    background-color: ${alpha(theme.palette.primary.main, 0.1)};
    color: ${theme.palette.primary.main};
    border-left: 3px solid ${theme.palette.primary.main};
    
    .${listItemIconClasses.root} {
      color: ${theme.palette.primary.main};
      margin-left: -3px;
    }
  }
`);

const Spacer = styled("div")`
  flex: 1;
  min-height: 2rem;
`;
