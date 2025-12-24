// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import "./App.css";

import { CssBaseline, ThemeProvider } from "@mui/material";
import { Provider } from "react-redux";
import { baselightTheme } from "./theme/DefaultColors";
import { RouterProvider } from "react-router";
import router from "./routes/Router.js";
import { ConfigProvider } from "./ConfigContext";
import { AuthProvider } from "./AuthContext";
import store from "./redux/store.js";
import {
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";

function App() {
  const theme = baselightTheme;
  const queryClient = new QueryClient();
  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <ConfigProvider>
          <AuthProvider>
            <ThemeProvider theme={theme}>
              <CssBaseline />
              <RouterProvider router={router} />
            </ThemeProvider>
          </AuthProvider>
        </ConfigProvider>
      </QueryClientProvider>
    </Provider>
  );
}

export default App;
