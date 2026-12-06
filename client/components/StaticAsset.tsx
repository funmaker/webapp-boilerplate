import React from "react";
import { styled } from "@mui/material";

export type StaticAssetName
  = "logoSmall"
  | "logo";

interface StaticAssetSpecificProps {
  name?: StaticAssetName;
  width?: number | string;
  height?: number | string;
}

export type StaticAssetProps = ComponentWrapper<StaticAssetSpecificProps, React.ComponentProps<"img">>;

export default function StaticAsset({ name, ...rest }: StaticAssetProps) {
  switch(name) {
    case "logoSmall":
      return <img width="64" height="64" src="/static/logoSmall.svg" alt={name} {...rest} />;
    case "logo":
      return <img width="224" height="64" src="/static/logo.svg" alt={name} {...rest} />;
    default: {
      const { width, height, alt, ...restRest } = rest;
      return (
        <Placeholder style={{ width, height }}
                     data-alt={alt ?? name ?? "Placeholder"}
                     data-alt2={`${width}x${height}`}
                     {...restRest} />
      );
    }
  }
}

const Placeholder = styled("div")`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  background-color: gray;
  color: lightgray;
  font-size: 15px;
  font-family: monospace;
  font-weight: bold;
  border: dashed lightgray 5px;
  box-sizing: border-box;
  cursor: default;
  user-select: none;
  position: relative;
  text-align: center;
  
  &::before { content: attr(data-alt) }
  &::after { content: attr(data-alt2) }
`;
