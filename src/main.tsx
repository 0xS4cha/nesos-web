import { createRoot, hydrateRoot } from "react-dom/client";
import { App } from "./App";
import "./index.css";
import { langOfPage } from "./lib/i18n";

const root = document.getElementById("root")!;
const app = <App lang={langOfPage()} />;
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
