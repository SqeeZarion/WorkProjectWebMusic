import React from "react";
import ReactDOM from "react-dom/client";
import { Provider as ReduxProvider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import { Provider as AlertProvider, AlertProviderProps } from "react-alert";
import AlertTemplate from "react-alert-template-basic";
import * as Sentry from "@sentry/react";

import App from "./App";
import store from "./redux/store";
import * as serviceWorker from "./serviceWorker";
import "./index.css";

// Ініціалізація Sentry
Sentry.init({
  dsn: process.env.REACT_APP_SENTRY_DNS
});

// Налаштування alert
const alertOptions: AlertProviderProps = {
  template: AlertTemplate,
  position: "bottom center",
  timeout: 3500,
  offset: "90px",
  transition: "scale"
};

// React 18 API
const root = ReactDOM.createRoot(
    document.getElementById("root") as HTMLElement
);

root.render(
    <ReduxProvider store={store}>
      <BrowserRouter>
        <AlertProvider {...alertOptions}>
          <App />
        </AlertProvider>
      </BrowserRouter>
    </ReduxProvider>
);

// Service Worker
serviceWorker.unregister();
