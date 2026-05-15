import React from "react";
import { createRoot } from "react-dom/client";

window.React = React;

const root = createRoot(document.getElementById("react-app") as HTMLElement);
root.render(<p>Hello world!</p>);
