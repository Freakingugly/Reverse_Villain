import { useState } from 'react'
type Tile = 'fist' | 'shield' | 'magic' | 'heal'
type Props = { onComplete: (result: 'win' | 'loss') => void }
const symbols: Record<Tile, string> = { fist: '✊', shield: '🛡️', magic: '✦', heal: '✚' }
const colors: Record<Tile, string> = { fist: 'gold', shield: 'blue', magic: 'purple', heal: 'green' }
const randomTile = (): Tile => (['fist', 'shield', 'magic', 'heal'] as Tile[])[Math.floor(Math.random() * 4)]
const makeBoard = (): Tile[][] => Array.from({ length: 5 }, () => Array.from({ length: 5 }, randomTile))
const key = (r: number, c: number) => r * 5 + c
function matchedCells(board: Tile[][]): Set<number> {
 const found = new Set<number>()
 for (let r=0;r<5;r++) for(let c=0;c<3;c++) if(board[r][c]===board[r][c+1] && board[r][c]===board[r][c+2]) { let end=c+2; while(end+1<5 && board[r][end+1]===board[r][c]) end++; for(let x=c;x<=end;x++) found.add(key(r,x)) }
 for (let c=0;c<5;c++) for(let r=0;r<3;r++) if(board[r][c]===board[r+1][c] && board[r][c]===board[r+2][c]) { let end=r+2; while(end+1<5 && board[end+1][c]===board[r][c]) end++; for(let y=r;y<=end;y++) found.add(key(y,c)) }
 return found
}
export default function Battle({ onComplete }: Props) {
 const [board,setBoard]=useState<Tile[][]>(()=>makeBoard())
 const [selected,setSelected]=useState<number|null>(null)
 const [hp,setHp]=useState(100), [enemyHp,setEnemyHp]=useState(100), [shield,setShield]=useState(0), [turn,setTurn]=useState(1)
 const [message,setMessage]=useState('Обери символ, а потім сусідню клітинку, щоб поміняти їх місцями.')
 const tap=(r:number,c:number)=>{
  if(hp<=0||enemyHp<=0)return
  const index=key(r,c)
  if(selected===null){setSelected(index);return}
  if(selected===index){setSelected(null);return}
  const sr=Math.floor(selected/5),sc=selected%5
  if(Math.abs(sr-r)+Math.abs(sc-c)!==1){setSelected(index);return}
  const next=board.map(row=>[...row]); [next[sr][sc],next[r][c]]=[next[r][c],next[sr][sc]]
  const matches=matchedCells(next); setSelected(null)
  if(!matches.size){setMessage('Комбінації немає. Спробуй інший хід.');return}
  const counts:Record<Tile,number>={fist:0,shield:0,magic:0,heal:0}
  for(const pos of matches) counts[next[Math.floor(pos/5)][pos%5]]++
  const damage=counts.fist*9+counts.magic*14, healing=counts.heal*8, guarding=counts.shield*7
  const nextEnemy=Math.max(0,enemyHp-damage), nextHp=Math.max(0,Math.min(100,hp+healing)-Math.max(0,12-shield-guarding))
  setEnemyHp(nextEnemy);setHp(nextHp);setShield(guarding);setTurn(v=>v+1)
  setMessage('Комбінація: шкода '+damage+', лікування +'+healing+', захист '+guarding+'. Супротивник відповів!')
  setBoard(next.map((row,y)=>row.map((tile,x)=>matches.has(key(y,x))?randomTile():tile)))
  if(nextEnemy<=0)onComplete('win');else if(nextHp<=0)onComplete('loss')
 }
 return <div className="battle-board">
  <div className="battle-heading"><span>КАЕЛЬ · ХІД {turn}</span><span>СУТИЧКА</span></div>
  <div className="battle-bars"><div><label>Каель · {hp} HP</label><div className="hp-track"><i style={{width:hp+'%'}}/></div></div><div><label>Вартовий · {enemyHp} HP</label><div className="hp-track enemy"><i style={{width:enemyHp+'%'}}/></div></div></div>
  <div className="battle-legend"><span className="gold">✊ Атака</span><span className="blue">🛡️ Захист</span><span className="purple">✦ Магія</span><span className="green">✚ Лікування</span></div>
  <div className="match-grid" role="group" aria-label="Поле бою три в ряд">{board.map((row,r)=>row.map((tile,c)=>{const index=key(r,c);return <button key={index} className={'match-tile '+colors[tile]+' '+(selected===index?'selected':'')} onClick={()=>tap(r,c)} aria-label={tile}>{symbols[tile]}</button>}))}</div>
  <p className="battle-message">{message}</p><p className="battle-hint">З’єднуй 3 або більше однакових символів по горизонталі чи вертикалі.</p>
 </div>
}
