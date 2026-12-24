import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { readEmbeddedData } from "./site/data";
import "./site/site.css";

readEmbeddedData();

const root = document.getElementById("root") as HTMLElement;
const app = <StrictMode><BrowserRouter><App /></BrowserRouter></StrictMode>;

// Prerendered pages are taken over as they are; the development server starts from an empty page.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
