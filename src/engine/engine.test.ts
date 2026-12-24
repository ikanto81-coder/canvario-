import{describe,it,expect}from'vitest';import{PuzzleEngine}from'./engine';import{buildPieces}from'./geometry';
describe('Canvario core invariants',()=>{
 it('builds orthogonal neighbors only',()=>{const p=buildPieces(600,400,2,2).find(x=>x.id==='p-0-0')!;expect(p.neighbors).toEqual(['p-0-1','p-1-0']);});
 it('creates complementary shared edge pairs',()=>{const ps=buildPieces(600,400,2,2),a=ps.find(p=>p.id==='p-0-0')!,b=ps.find(p=>p.id==='p-0-1')!;expect(a.edges.right.kind).not.toBe(b.edges.left.kind);expect(a.edges.right.depth).toBe(b.edges.left.depth);expect(a.edges.right.offset).toBe(b.edges.left.offset);});
 it('rejects off-board and wrong-target merges',()=>{const e=new PuzzleEngine(600,400,2,2,'x');expect(e.tryMerge('p-0-0')).toEqual([]);});
 it('merges only target-aligned orthogonal neighbors',()=>{const e=new PuzzleEngine(600,400,2,2,'x');e.state.pieces.forEach(p=>{p.x=p.targetX;p.y=p.targetY});expect(e.tryMerge('p-0-0')).toContain('p-0-1');expect(e.get('p-1-1').groupId).not.toBe(e.get('p-0-0').groupId);});
 it('does not merge a piece that is even slightly off its target',()=>{const e=new PuzzleEngine(600,400,2,2,'x');e.state.pieces.forEach(p=>{p.x=p.targetX;p.y=p.targetY});e.get('p-0-1').x+=1;expect(e.tryMerge('p-0-0')).not.toContain('p-0-1');expect(e.get('p-0-1').groupId).not.toBe(e.get('p-0-0').groupId);});
 it('never merges diagonal pieces',()=>{const e=new PuzzleEngine(600,400,2,2,'x');e.state.pieces.forEach(p=>{p.x=p.targetX;p.y=p.targetY});expect(e.tryMerge('p-0-0')).not.toContain('p-1-1');expect(e.get('p-1-1').groupId).not.toBe(e.get('p-0-0').groupId);});
 it('moves an entire connected group together',()=>{const e=new PuzzleEngine(600,400,2,2,'x');e.state.pieces.forEach(p=>{p.x=p.targetX;p.y=p.targetY});e.tryMerge('p-0-0');const before=e.get('p-0-1').x;e.moveGroup('p-0-0',20,20);expect(e.get('p-0-1').x).toBe(before+20);});
 it('auto mode snaps within tolerance',()=>{const e=new PuzzleEngine(600,400,2,2,'x','auto'),p=e.get('p-0-0');p.x=p.targetX+5;p.y=p.targetY;expect(e.tryPlace(p.id)).toBe(true);expect(p.x).toBe(p.targetX);});
 it('manual mode requires precision',()=>{const e=new PuzzleEngine(600,400,2,2,'x','manual'),p=e.get('p-0-0');p.x=p.targetX+5;p.y=p.targetY;expect(e.tryPlace(p.id)).toBe(false);p.x=p.targetX+1;p.y=p.targetY;expect(e.tryPlace(p.id)).toBe(true);});
 it('free mode never auto-snaps',()=>{const e=new PuzzleEngine(600,400,2,2,'x','free'),p=e.get('p-0-0');p.x=p.targetX;p.y=p.targetY;expect(e.tryPlace(p.id)).toBe(false);});
});
