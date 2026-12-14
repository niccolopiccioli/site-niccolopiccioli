import React, { useMemo } from 'react';
import { Grid, Palette, toRuns } from './grid';

interface PixelArtProps {
  grid: Grid;
  palette: Palette;
  className?: string;
  /** Larghezza intrinseca di un pixel (solo per width/height di fallback). */
  px?: number;
  /** Es. "xMidYMax slice" per riempire un box senza deformare i pixel. */
  preserveAspectRatio?: string;
}

/** Rende una griglia pixel come SVG nitido (crispEdges), scalabile via CSS. */
const PixelArt: React.FC<PixelArtProps> = ({ grid, palette, className, px = 8, preserveAspectRatio }) => {
  const h = grid.length;
  const w = grid[0]?.length ?? 0;
  const runs = useMemo(() => toRuns(grid, palette), [grid, palette]);

  return (
    <svg
      className={className}
      viewBox={`0 0 ${w} ${h}`}
      width={w * px}
      height={h * px}
      shapeRendering="crispEdges"
      preserveAspectRatio={preserveAspectRatio}
      aria-hidden="true"
      focusable="false"
    >
      {runs.map((r, i) => (
        <rect key={i} x={r.x} y={r.y} width={r.w} height={1} fill={r.c} />
      ))}
    </svg>
  );
};

export default PixelArt;
