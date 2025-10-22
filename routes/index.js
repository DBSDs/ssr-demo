import React from "react";
import { Routes, Route } from "react-router";
import Home from "../Home.js";
import About from "../About.js";

export default (
  <Routes>
    <Route path="/" exact element={<Home />} />
    <Route path="bbb" exact element={<About />} />
  </Routes>
);
