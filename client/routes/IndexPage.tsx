import React, { useEffect, useReducer } from 'react';
import { Paper, styled } from '@mui/material';
import { IndexPageResponse } from "../../types/api/pages";
import usePageData from "../hooks/usePageData";

const busyBraile = ['⠙', '⠸', '⢰', '⣠', '⣄', '⡆', '⠇', '⠋'];

export default function IndexPage() {
  const { pageData } = usePageData<IndexPageResponse>();
  const [counter, incCounter] = useReducer(acc => acc + 1, 0);
  
  useEffect(() => {
    const id = setInterval(incCounter, 100);
    return () => clearInterval(id);
  }, []);
  
  return (
    <StyledIndexPage>
      <StyledPaper>
        {busyBraile[counter % busyBraile.length]}
        &ensp;
        {pageData?.kek}
        &ensp;
        {busyBraile[counter % busyBraile.length]}
      </StyledPaper>
    </StyledIndexPage>
  );
}

const StyledIndexPage = styled("div")`
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const StyledPaper = styled(Paper)`
    padding: 2em;
`;
