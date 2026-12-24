import { NavLink, Outlet } from "react-router-dom";
import { getEnabledModules, type PlatformModule } from "./modules";

export function AppShell({ modules }: { modules: PlatformModule[] }) {
  const enabled = getEnabledModules(modules);

  return (
    <div>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <header>
        <nav aria-label="Primary navigation">
          <NavLink
            to="/communities"
            className={({ isActive }) => (isActive ? "active" : undefined)}
          >
            Communities
          </NavLink>
          {enabled.map((mod) => (
            <NavLink
              key={mod.id}
              to={mod.path}
              className={({ isActive }) => (isActive ? "active" : undefined)}
            >
              {mod.label}
            </NavLink>
          ))}
        </nav>
      </header>

      <main id="main-content" tabIndex={-1}>
        <Outlet />
      </main>
    </div>
  );
}
