import { Button, ButtonProps } from "@mui/material";
import React from "react";
import useAsyncCallback from "../hooks/useAsyncCallback";

export interface AsyncButtonProps extends Omit<ButtonProps, "onClick"> {
  loading?: boolean;
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => Promise<any>;
}

export default function AsyncButton({ loading: loadingProp, onClick: onClickProp, children, ...props }: AsyncButtonProps) {
  let [onClick, loading] = useAsyncCallback(async (event: React.MouseEvent<HTMLButtonElement>) => {
    if(loadingProp) return;
    if(onClickProp) await onClickProp(event);
  }, [loadingProp, onClickProp]);
  
  loading = loadingProp ?? loading;
  
  return (
    <Button loading={loading} {...props} onClick={onClick}>{children}</Button>
  );
}
