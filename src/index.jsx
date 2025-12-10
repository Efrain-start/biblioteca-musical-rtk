import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { Provider } from "react-redux";
import store from "./redux/store";
import { BrowserRouter } from "react-router-dom";   // 👈 NUEVO

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter>          {/* 👈 ENVOLVEMOS App EN EL ROUTER */}
        <App />
      </BrowserRouter>
    </Provider>
  </React.StrictMode>
);
