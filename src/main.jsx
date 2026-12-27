import React from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css";

const root = document.getElementById("root");
const content = <React.StrictMode><BrowserRouter><App/></BrowserRouter></React.StrictMode>;
if(root.hasChildNodes()) hydrateRoot(root,content);
else createRoot(root).render(content);
