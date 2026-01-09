import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { createBrowserRouter, RouterProvider } from "react-router";
import { ConfigProvider } from "./context/ConfigProvider.tsx";
import { ThemeProvider } from "./context/ThemeProvider.tsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
]);

createRoot(document.getElementById("root")!).render(
  <ThemeProvider defaultTheme="dark">
    <ConfigProvider>
      <RouterProvider router={router} />
    </ConfigProvider>
  </ThemeProvider>
);
