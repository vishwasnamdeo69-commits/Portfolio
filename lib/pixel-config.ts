/** Shared Tensor26-style grid constants */
export const GRID_CELL = {
  sm: 48,
  md: 60,
  lg: 72,
} as const;

export function getGridCellSize(width = typeof window !== "undefined" ? window.innerWidth : 1280) {
  if (width < 640) return GRID_CELL.sm;
  if (width < 1024) return GRID_CELL.md;
  return GRID_CELL.lg;
}

export const EASE_SMOOTH = "cubic-bezier(0.22, 1, 0.36, 1)" as const;

/** Cursor smoothing — lower = silkier */
export const CURSOR_LERP = 0.12;

/** Hover illumination radius in grid cells */
export const HOVER_RADIUS_CELLS = 5;
