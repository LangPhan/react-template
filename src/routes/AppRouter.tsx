import {
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import {
  BrowserRouter,
  Route,
  Routes,
} from "react-router-dom";
import About from "../pages/About";
import Home from "../pages/Home";

export function AppRouter() {
  const queryClient = new QueryClient();
  return (
    <QueryClientProvider
      client={queryClient}
    >
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={<Home />}
          />
          <Route
            path="/about"
            element={<About />}
          />
        </Routes>
      </BrowserRouter>
      <ReactQueryDevtools
        initialIsOpen={false}
      />
    </QueryClientProvider>
  );
}
