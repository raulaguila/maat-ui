/**
 * Inline <head> script that applies the saved collapsed sidebar (zustand-persisted `state.sidebarCollapsed`
 * under `uiKey`) and density (under `densityKey`) before the first paint. The shell removes the
 * `sidebar-collapsed` class once its store takes over.
 */
export function prePaintScript({ uiKey, densityKey }: { uiKey: string; densityKey?: string }): string {
  const ui = JSON.stringify(uiKey);
  const density = densityKey
    ? `try{var d=localStorage.getItem(${JSON.stringify(densityKey)});if(d==='comfortable'||d==='compact')document.documentElement.setAttribute('data-density',d)}catch(e){}`
    : "";
  return `(function(){try{var r=localStorage.getItem(${ui});var p=r&&JSON.parse(r);if(p&&p.state&&p.state.sidebarCollapsed)document.documentElement.classList.add('sidebar-collapsed')}catch(e){}${density}})();`;
}
