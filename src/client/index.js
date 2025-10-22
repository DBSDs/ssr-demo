import React from "react";
import { BrowserRouter } from "react-router";
import Router from "../../routes";
import { hydrateRoot } from "react-dom/client";

const App = () => {
  return (
    <BrowserRouter>
      <Router />
    </BrowserRouter>
  );
};

hydrateRoot(<App />, document.getElementById("root"));
