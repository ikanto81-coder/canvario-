import{buildPieces}from'./geometry';import type{PlacementMode,Piece,PuzzleState}from'./types';
export class PuzzleEngine{
 state:PuzzleState;
 constructor(width:number,height:number,rows:number,cols:number,imageUrl:string,mode:PlacementMode='auto'){this.state={width,height,rows,cols,pieces:buildPieces(width,height,rows,cols),mode,tolerance:Math.min(width/cols,height/rows)*.22,imageUrl};}
 setMode(mode:PlacementMode){this.state.mode=mode;}
 get(id:string){const p=this.state.pieces.find(q=>q.id===id);if(!p)throw Error('Unknown piece '+id);return p;}
 groupIds(id:string){const root=this.get(id).groupId;return this.state.pieces.filter(p=>p.groupId===root).map(p=>p.id);}
 groupSize(id:string){return this.groupIds(id).length;}
 moveGroup(id:string,x:number,y:number){const p=this.get(id);if(p.locked&&this.groupSize(id)===1)return false;const dx=x-p.x,dy=y-p.y;for(const key of this.groupIds(id)){const q=this.get(key);q.x+=dx;q.y+=dy;q.locked=false;}return true;}
 private onBoard(p:Piece){return p.x>=-p.width*.08&&p.y>=-p.height*.08&&p.x+p.width<=this.state.width+p.width*.08&&p.y+p.height<=this.state.height+p.height*.08;}
 private distance(p:Piece){return Math.hypot(p.x-p.targetX,p.y-p.targetY);}
 private aligned(p:Piece){const threshold=this.state.mode==='manual'?Math.min(p.width,p.height)*.015:this.state.tolerance;return this.distance(p)<=threshold;}
 tryPlace(id:string){const p=this.get(id);if(this.state.mode==='free'||!this.aligned(p)||!this.onBoard(p))return false;const dx=p.targetX-p.x,dy=p.targetY-p.y;for(const key of this.groupIds(id)){const q=this.get(key);q.x+=dx;q.y+=dy;}this.get(id).locked=true;return true;}
 tryMerge(id:string){const start=this.get(id);if(!this.onBoard(start)||this.distance(start)>.75)return[];const root=start.groupId,merged:string[]=[],seen=new Set<string>();let changed=true;while(changed){changed=false;const members=this.state.pieces.filter(p=>p.groupId===root&&this.onBoard(p)&&this.distance(p)<=.75);for(const a of members){for(const nid of a.neighbors){const b=this.get(nid),old=b.groupId;if(old===root||seen.has(nid)||!this.onBoard(b)||this.distance(b)>.75)continue;const expectedX=a.targetX-b.targetX,expectedY=a.targetY-b.targetY,actualX=a.x-b.x,actualY=a.y-b.y,eps=.8;if(Math.abs(actualX-expectedX)>eps||Math.abs(actualY-expectedY)>eps)continue;this.state.pieces.forEach(p=>{if(p.groupId===old)p.groupId=root;});merged.push(nid);seen.add(nid);changed=true;}}}return merged;}
 get progress(){return this.state.pieces.filter(p=>this.distance(p)<1).length;}
 get complete(){return this.progress===this.state.pieces.length;}
}
