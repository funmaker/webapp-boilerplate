import React from "react";
import { Link as WouterLink, useRoute } from "wouter";
import { Link as MuiLink, LinkProps as MuiLinkProps } from "@mui/material";
import { classJoin } from "../helpers/utils";

export interface LinkProps extends MuiLinkProps {
  to: string;
  external?: boolean;
  nav?: boolean;
  replace?: boolean;
  noMui?: boolean;
}

export default function Link({ to, external, nav = false, replace = false, noMui, className, children, ref, ...muiProps }: LinkProps) {
  const { href, color, underline, variant, sx, classes, TypographyClasses, component, align, gutterBottom, noWrap, variantMapping, ...rest } = muiProps;
  
  const [routeMatch] = useRoute(to.startsWith("~") ? to.slice(1) : to);
  const isActive = nav && routeMatch;
  
  if(to === "#") {
    return <MuiLink href={to} className={className} {...muiProps} ref={ref}>{children}</MuiLink>;
  } if(external && noMui) {
    return <a target="_blank" rel="noopener noreferrer" href={to} className={className} {...rest} ref={ref}>{children}</a>;
  } else if(external) {
    return <MuiLink target="_blank" rel="noopener noreferrer" href={to} className={className} {...muiProps} ref={ref}>{children}</MuiLink>;
  } else if(noMui) {
    return <WouterLink to={to} replace={replace} className={classJoin(className, isActive && "active")} {...rest} ref={ref}>{children}</WouterLink>;
  } else {
    return <WouterLink to={to} replace={replace} asChild><MuiLink className={classJoin(className, isActive && "active")} {...muiProps} ref={ref}>{children}</MuiLink></WouterLink>;
  }
}
