export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
          <span className="font-display text-sm font-bold text-slate-900">CanopyEdge</span>
          <span aria-hidden="true">·</span>
          <span>Case Study 9.2 — Crop Pest Detection with Edge Vision Cameras</span>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap items-center gap-6 text-xs text-slate-600">
          <a href="#overview" className="hover:text-slate-900 whitespace-nowrap">
            Overview
          </a>
          <a href="#architecture" className="hover:text-slate-900 whitespace-nowrap">
            Architecture
          </a>
          <a href="#simulator" className="hover:text-slate-900 whitespace-nowrap">
            Field Simulator
          </a>
          <a href="#outcomes" className="hover:text-slate-900 whitespace-nowrap">
            Case Brief
          </a>
        </nav>
      </div>
    </footer>
  );
}
