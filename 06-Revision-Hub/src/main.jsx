import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./app/App.jsx";
import { HubProvider } from "./data/HubContext.jsx";
import "./styles/global.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <HubProvider>
        <App />
      </HubProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
