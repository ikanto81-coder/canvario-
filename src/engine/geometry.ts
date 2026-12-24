import type {Edge,Piece} from './types';
const rand=(seed:number,n:number)=>{const x=Math.sin(seed*9283+n*71)*43758.5453;return x-Math.floor(x)};
function makeEdge(kind:Edge['kind'],seed:number):Edge{return{kind,depth:.17+rand(seed,1)*.08,offset:.38+rand(seed,2)*.24,sign:rand(seed,3)>.5?1:-1};}
export function buildPieces(width:number,height:number,rows:number,cols:number):Piece[]{
 const w=width/cols,h=height/rows,grid:Piece[][]=[];
 for(let r=0;r<rows;r++){grid[r]=[];for(let c=0;c<cols;c++){grid[r][c]={id:`p-${r}-${c}`,row:r,col:c,targetX:c*w,targetY:r*h,x:0,y:0,width:w,height:h,edges:{top:makeEdge(r?'socket':'flat',r*cols+c+1),right:makeEdge(c===cols-1?'flat':'tab',r*cols+c+2),bottom:makeEdge(r===rows-1?'flat':'tab',r*cols+c+3),left:makeEdge(c?'socket':'flat',r*cols+c+4)},neighbors:[],groupId:`p-${r}-${c}`,locked:false};}}
 for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const p=grid[r][c];p.neighbors=[grid[r-1]?.[c]?.id,grid[r]?.[c+1]?.id,grid[r+1]?.[c]?.id,grid[r]?.[c-1]?.id].filter(Boolean) as string[];if(c<cols-1){const e=makeEdge('tab',r*cols+c+71);p.edges.right=e;grid[r][c+1].edges.left={...e,kind:'socket',sign:(-e.sign) as 1|-1};}if(r<rows-1){const e=makeEdge('tab',r*cols+c+131);p.edges.bottom=e;grid[r+1][c].edges.top={...e,kind:'socket',sign:(-e.sign) as 1|-1};}}
 return grid.flat();
}
type Side='top'|'right'|'bottom'|'left';
function edgeCurve(ctx:CanvasRenderingContext2D,side:Side,len:number,ed:Edge){const horizontal=side==='top'||side==='bottom',reverse=side==='bottom'||side==='left',outward=(side==='top'||side==='left')?-1:1;const d=ed.depth*len*ed.sign*(ed.kind==='socket'?-1:1)*outward,a=ed.offset*len,span=len*.12;const start=a-span,end=a+span;
 if(horizontal){const y=side==='top'?0:len;const x1=reverse?len-start:start,x2=reverse?len-end:end;ctx.lineTo(x1,y);ctx.bezierCurveTo(x1,y+d,x2,y+d,x2,y);ctx.lineTo(reverse?0:len,y);}
 else{const x=side==='left'?0:len,y1=reverse?len-start:start,y2=reverse?len-end:end;ctx.lineTo(x,y1);ctx.bezierCurveTo(x+d,y1,x+d,y2,x,y2);ctx.lineTo(x,reverse?0:len);}
}
export function tracePiece(ctx:CanvasRenderingContext2D,p:Piece){const{width:w,height:h,edges:e}=p;ctx.beginPath();ctx.moveTo(0,0);if(e.top.kind==='flat')ctx.lineTo(w,0);else edgeCurve(ctx,'top',w,e.top);if(e.right.kind==='flat')ctx.lineTo(w,h);else edgeCurve(ctx,'right',h,e.right);if(e.bottom.kind==='flat')ctx.lineTo(0,h);else edgeCurve(ctx,'bottom',w,e.bottom);if(e.left.kind==='flat')ctx.lineTo(0,0);else edgeCurve(ctx,'left',h,e.left);ctx.closePath();}
export function containsPiece(p:Piece,x:number,y:number){return x>=p.x-p.width*.25&&x<=p.x+p.width*1.25&&y>=p.y-p.height*.25&&y<=p.y+p.height*1.25;}
