import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { DashboardShell } from "../features/dashboard/DashboardShell";
import { EarlyAccessPlaceholder } from "../features/landing/EarlyAccessPlaceholder";
import { LandingPage } from "../features/landing/LandingPage";

const queryClient = new QueryClient();

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/dashboard" element={<DashboardShell />} />
          <Route path="/early-access" element={<EarlyAccessPlaceholder />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}
