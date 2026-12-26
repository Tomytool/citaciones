import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import "./index.css";
import { Tablas } from "./Tablas";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: Infinity, // Tablas relacionales estáticas inmutables durante la sesión
      gcTime: 1000 * 60 * 60, // Retención en caché de 1 hora
      refetchOnWindowFocus: false,
    },
  },
});

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <Tablas />
    </QueryClientProvider>
  </StrictMode>
);
