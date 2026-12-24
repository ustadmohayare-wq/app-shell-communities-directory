export interface PlatformModule {
  id: string;
  label: string;
  path: string;
  enabled: boolean;
}

export function getEnabledModules(modules: PlatformModule[]): PlatformModule[] {
  return modules.filter((m) => m.enabled);
}
