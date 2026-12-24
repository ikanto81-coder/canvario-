export type PlacementMode = "auto" | "manual" | "free";
export type EdgeKind = "flat" | "tab" | "socket";
export type Point = Readonly<{ x: number; y: number }>;
export type Edge = Readonly<{ kind: EdgeKind; seed: number }>;
export type PieceId = string;

export interface Piece {
  readonly id: PieceId;
  readonly row: number;
  readonly column: number;
  readonly target: Point;
  readonly edges: Readonly<{ top: Edge; right: Edge; bottom: Edge; left: Edge }>;
  readonly neighbors: Readonly<{ top?: PieceId; right?: PieceId; bottom?: PieceId; left?: PieceId }>;
  position: Point;
  groupId: string;
  locked: boolean;
}

export interface PuzzleConfig {
  readonly width: number;
  readonly height: number;
  readonly columns: number;
  readonly rows: number;
  readonly seed?: number;
  readonly snapTolerance?: number;
  readonly mode?: PlacementMode;
}

export interface PuzzleSnapshot {
  readonly pieces: readonly Readonly<Piece>[];
  readonly groups: readonly Readonly<{ id: string; pieceIds: readonly PieceId[] }>[];
  readonly completed: boolean;
  readonly mode: PlacementMode;
}

export type PlacementResult =
  | { readonly accepted: true; readonly locked: boolean; readonly mergedGroups: readonly string[] }
  | { readonly accepted: false; readonly reason: "unknown-piece" | "locked" | "outside-board" | "not-at-target" | "invalid-neighbor" };
