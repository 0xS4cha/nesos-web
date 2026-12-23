import { createRoot, hydrateRoot } from "react-dom/client";
import { App } from "./App";
import "./index.css";
import { pathOf, placeOf } from "./lib/router";

const root = document.getElementById("root")!;
const place = placeOf(location.pathname);
const app = <App place={place} />;
// For an unknown address the server sends another page, which cannot be hydrated.
if (root.dataset.page === pathOf(place)) hydrateRoot(root, app);
else createRoot(root).render(app);
