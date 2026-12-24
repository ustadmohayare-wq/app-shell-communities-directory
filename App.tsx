import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AppShell } from "./core/AppShell";
import { CommunitiesPage } from "./core/CommunitiesPage";
import { CommunityPage } from "./core/CommunityPage";
import { NotFoundPage } from "./core/NotFoundPage";
import type { PlatformModule } from "./core/modules";

const MODULES: PlatformModule[] = [];

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppShell modules={MODULES} />}>
          <Route path="/communities" element={<CommunitiesPage />} />
          <Route path="/communities/:id" element={<CommunityPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
