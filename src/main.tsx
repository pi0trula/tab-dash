import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { createBrowserRouter, Navigate, RouterProvider } from "react-router";
import { ConfigProvider } from "./context/ConfigProvider.tsx";
import { ThemeProvider } from "./context/ThemeProvider.tsx";
import ErrorBoundary from "./components/error-boundary/error-boundary.tsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <ErrorBoundary />,
  },
  {
    path: "*",
    element: <Navigate to="/" replace />,
  },
]);

createRoot(document.getElementById("root")!).render(
  <ThemeProvider>
    <ConfigProvider>
      <RouterProvider router={router} />
    </ConfigProvider>
  </ThemeProvider>,
);
