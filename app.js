const express = require("express");
import React from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import Router from "./routes";

const app = express();
app.use(express.static("public"));

app.get("*a", (req, res) => {
  const content = renderToString(
    <StaticRouter location={req.url} context={{}}>
      {Router}
    </StaticRouter>
  );
  res.send(`
  <html>
    <head>
      <title>ssr demo</title>
    </head>
    <body>
    <div id="root">
      ${content}
    </div>
    <script src="/index.js"></script>
    </body>
  </html>`);
});

app.listen(3000, () => {
  console.log("Example app listening at http://localhost:3000");
});
