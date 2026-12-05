import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { ConfigProvider } from "./context/ConfigProvider.tsx";
import ErrorBoundary from "./components/error-boundary/error-boundary.tsx";

createRoot(document.getElementById("root")!).render(
  <ErrorBoundary>
    <ConfigProvider>
      <App />
    </ConfigProvider>
  </ErrorBoundary>,
);
