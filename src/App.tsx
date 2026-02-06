import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import PreviewLandingPage from "./pages/PreviewLandingPage";
import ElementPage from "./pages/ElementPage";
import SystemPage from "./pages/SystemPage";
import NotFoundPage from "./pages/NotFoundPage";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<PreviewLandingPage />} />
        <Route path="/elements/:elementId" element={<ElementPage />} />
        <Route path="/elements/:elementId/systems/:systemId" element={<SystemPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
