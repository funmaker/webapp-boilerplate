import React, { useEffect } from 'react';
import { Router, Route, Switch, useLocation } from "wouter";
import { CssBaseline, ThemeProvider } from '@mui/material';
import { toast, ToastContainer } from "react-toastify";
import { COLOR_SCHEME_KEY, InitialData } from "../types/api/commons";
import { ClientError } from "./helpers/clientError";
import { PageDataProvider } from "./hooks/usePageData";
import { SSRProvider } from "./hooks/useSSR";
import schemeStorageManager from "./hooks/colorSchemeManager";
import Layout from "./components/layout/Layout";
import ErrorPage from "./routes/ErrorPage";
import IndexPage from "./routes/IndexPage";
import TestPage from "./routes/TestPage";
import theme from "./theme";
import "./globals.css";

interface AppProps {
  initialData: InitialData;
}

export default function App({ initialData }: AppProps) {
  const [, navigate] = useLocation();
  
  useEffect(() => {
    const initialError = initialData?._error;
    if(initialError) {
      toast.error(initialError?.message || "Something Happened");
      
      if(initialError.status === 401) {
        // navigate(`/auth/login${qsStringify({ redirect: locationRef.current.pathname + locationRef.current.search + locationRef.current.hash })}`);
      } else if(initialError.status === 403) {
        navigate(`/`);
      }
    }
  }, [initialData, navigate]);
  
  return (
    <ThemeProvider theme={theme}
                   noSsr
                   defaultMode={initialData._colorScheme}
                   modeStorageKey={COLOR_SCHEME_KEY}
                   storageManager={schemeStorageManager}>
      <CssBaseline />
      <SSRProvider>
        <PageDataProvider initialData={initialData}>
          <Router>
            <Switch>
              <Route path="/"><Layout><IndexPage /></Layout></Route>
              <Route path="/test"><Layout><TestPage /></Layout></Route>
              <Route><Layout><ErrorPage error={notFoundError} /></Layout></Route>
            </Switch>
          </Router>
          <ToastContainer position="bottom-right" newestOnTop />
        </PageDataProvider>
      </SSRProvider>
    </ThemeProvider>
  );
}

const notFoundError = new ClientError(new Error("Page Not Found"));
