import type { Edge, EdgeKind, Point } from "./types.js";

export function edgePath(kind: EdgeKind, length: number, seed = 1): string {
  if (kind === "flat" || length <= 0) return `M 0 0 L ${length} 0`;
  const sign = kind === "tab" ? -1 : 1;
  const depth = Math.min(length * 0.22, 18) * sign;
  const neck = length * 0.28;
  const center = length / 2;
  const wobble = ((Math.abs(seed) % 7) - 3) * length * 0.006;
  return [
    "M 0 0",
    `L ${center - neck} 0`,
    `C ${center - neck * 0.72} ${wobble} ${center - neck * 0.95} ${depth} ${center - neck * 0.28} ${depth}`,
    `C ${center - neck * 0.08} ${depth} ${center - neck * 0.1} ${depth * 0.78} ${center} ${depth * 0.78}`,
    `C ${center + neck * 0.1} ${depth * 0.78} ${center + neck * 0.08} ${depth} ${center + neck * 0.28} ${depth}`,
    `C ${center + neck * 0.95} ${depth} ${center + neck * 0.72} ${wobble} ${center + neck} 0`,
    `L ${length} 0`
  ].join(" ");
}

export function opposite(kind: EdgeKind): EdgeKind {
  return kind === "tab" ? "socket" : kind === "socket" ? "tab" : "flat";
}

export function distance(a: Point, b: Point): number {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

export function pointInBoard(p: Point, width: number, height: number): boolean {
  return p.x >= 0 && p.y >= 0 && p.x <= width && p.y <= height;
}

export function makeEdge(kind: EdgeKind, seed: number): Edge {
  return Object.freeze({ kind, seed });
}
