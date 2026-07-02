// 1.- libraries
import React from "react";
import ReactDOM from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

// 2.- components
import App from "./App";

// 3.- resources
import "./shared/styles/index.css";

const rootElement = document.getElementById("root");
const queryClient = new QueryClient();

if (!rootElement) {
    throw new Error("No se encontró el elemento root en el DOM");
}

ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
        <QueryClientProvider client={queryClient}>
            <App />
        </QueryClientProvider>
    </React.StrictMode>,
);
