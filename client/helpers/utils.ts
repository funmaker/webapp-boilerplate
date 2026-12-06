import { StyledOptions } from "@mui/styled-engine";

export function classJoin(...classes: Array<string | null | undefined | false>) {
  return classes.filter(x => x).join(" ") || undefined;
}

export const transientOptions: StyledOptions<any> = {
  shouldForwardProp: (propName: string) => !propName.startsWith('$'),
};
