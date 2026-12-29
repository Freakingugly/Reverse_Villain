import { useEffect, useState } from 'react'
type Tile='blade'|'guard'|'rune'|'heart'
type Props={mode:'classic'|'match3';enemyName:string;enemyImage:string;enemyDescription:string;onComplete:(result:'win'|'loss')=>void}
const icons:Record<Tile,string>={blade:'⚔',guard:'🛡',rune:'✦',heart:'✚'}
const randomTile=():Tile=>(['blade','guard','rune','heart'] as Tile[])[Math.floor(Math.random()*4)]
const p=(r:number,c:number)=>r*6+c
function matches(b:Tile[][]){const s=new Set<number>();for(let r=0;r<6;r++)for(let c=0;c<6;c++){let x=c;while(x+1<6&&b[r][x+1]===b[r][c])x++;if(x-c>=2)for(let k=c;k<=x;k++)s.add(p(r,k))}for(let c=0;c<6;c++)for(let r=0;r<6;r++){let y=r;while(y+1<6&&b[y+1][c]===b[r][c])y++;if(y-r>=2)for(let k=r;k<=y;k++)s.add(p(k,c))}return s}
function newBoard(){let b:Tile[][];do{b=Array.from({length:6},()=>Array.from({length:6},randomTile))}while(matches(b).size);return b}
function drop(b:Tile[][],m:Set<number>){const n=b.map(row=>[...row]);for(let c=0;c<6;c++){const keep:Tile[]=[];for(let r=5;r>=0;r--)if(!m.has(p(r,c)))keep.push(n[r][c]);while(keep.length<6)keep.push(randomTile());for(let r=5;r>=0;r--)n[r][c]=keep[5-r]}return n}
export default function Battle({mode,enemyName,enemyImage,onComplete}:Props){
 const [board,setBoard]=useState<Tile[][]>(newBoard),[selected,setSelected]=useState<number|null>(null)
 const [hp,setHp]=useState(100),[enemyHp,setEnemyHp]=useState(130),[mana,setMana]=useState(3),[turn,setTurn]=useState(1)
 const [intent,setIntent]=useState<'strike'|'heavy'|'curse'>('strike'),[message,setMessage]=useState('Вивчи намір ворога та обери дію.')
 const [busy,setBusy]=useState(false),[result,setResult]=useState<'win'|'loss'|null>(null),[fx,setFx]=useState('')
 const finish=(v:'win'|'loss')=>{if(result)return;setResult(v);setBusy(false);setMessage(v==='win'?'Вартового переможено.':'Каель більше не може продовжувати бій.')}
 const enemyTurn=(player:number,block:number,foe:number)=>{if(foe<=0){finish('win');return}const raw=intent==='heavy'?25:intent==='curse'?18:14;const damage=Math.max(0,raw-block);const left=Math.max(0,player-damage);setHp(left);setIntent(Math.random()<.35?'heavy':Math.random()<.35?'curse':'strike');setFx('hurt');setMessage((intent==='heavy'?'Важкий удар! ':intent==='curse'?'Прокляття! ':'Атака ворога! ')+'Отримано '+damage+' шкоди.');if(left<=0)finish('loss')}
 const act=(kind:'attack'|'guard'|'magic'|'heal')=>{if(busy||result)return;let h=hp,e=enemyHp,m=mana,block=0;if(kind==='attack'){e=Math.max(0,e-20);setMessage('Контратака Каеля завдала 20 шкоди.');setFx('hit')}if(kind==='guard'){block=26;setMessage('Каель підняв щит: наступний удар послаблено.')}if(kind==='magic'){if(m<2){setMessage('Для руни потрібно 2 одиниці мани.');return}m-=2;e=Math.max(0,e-42);setMessage('Руна розлому вибухнула: 42 магічної шкоди!');setFx('magic')}if(kind==='heal'){if(m<1){setMessage('Для лікування потрібна 1 одиниця мани.');return}m--;h=Math.min(100,h+28);setHp(h);setMessage('Каель відновив 28 HP.');setFx('heal')}setEnemyHp(e);setMana(m);if(e<=0){finish('win');return}setBusy(true);setTimeout(()=>{enemyTurn(h,block,e);setMana(v=>Math.min(5,v+1));setTurn(v=>v+1);setBusy(false)},650)}
 const tap=(r:number,c:number)=>{if(busy||result)return;const idx=p(r,c);if(selected===null){setSelected(idx);return}if(idx===selected){setSelected(null);return}const sr=Math.floor(selected/6),sc=selected%6;if(Math.abs(sr-r)+Math.abs(sc-c)!==1){setSelected(idx);return}const n=board.map(row=>[...row]);[n[sr][sc],n[r][c]]=[n[r][c],n[sr][sc]];const m=matches(n);setSelected(null);if(!m.size){setMessage('Невдалий обмін: комбінація не утворилася.');return}let blade=0,guard=0,rune=0,heart=0;m.forEach(i=>{const t=n[Math.floor(i/6)][i%6];if(t==='blade')blade++;if(t==='guard')guard++;if(t==='rune')rune++;if(t==='heart')heart++});const damage=blade*9+rune*13,block=guard*7,heal=heart*7,e=Math.max(0,enemyHp-damage),h=Math.min(100,hp+heal);setEnemyHp(e);setHp(h);setMana(v=>Math.min(5,v+Math.floor(rune/3)));setBoard(drop(n,m));setMessage('Комбінація '+m.size+': ворогу −'+damage+' HP, Каелю +'+heal+' HP, щит '+block+'.');setFx(damage?'hit':heal?'heal':'');if(e<=0){finish('win');return}setBusy(true);setTimeout(()=>{enemyTurn(h,block,e);setMana(v=>Math.min(5,v+1));setTurn(v=>v+1);setBusy(false)},650)}
 useEffect(()=>{if(fx){const t=setTimeout(()=>setFx(''),500);return()=>clearTimeout(t)}},[fx])
 return <section className={'battle-board '+(mode==='match3'?'battle-board-strategic':'')}>
 <div className="battle-topline"><span>СУТИЧКА · ХІД {turn}</span><span>{mode==='classic'?'ТАКТИЧНИЙ БІЙ':'СТРАТЕГІЧНИЙ БІЙ'}</span></div>
 {mode==='match3'?<>
  <div className="match-scene-stage">
   <div className="match-scene-hud">
    <div className="scene-hud-side"><b>Каель</b><div className="scene-hp"><i style={{width:hp+'%'}}/></div><small>{hp}/100 HP</small><div className="scene-mana">✦ Мана {mana}/5</div></div>
    <div className="scene-hud-side enemy-hud"><b>{enemyName}</b><div className="scene-hp enemy"><i style={{width:(enemyHp/130*100)+'%'}}/></div><small>{enemyHp}/130 HP</small><div className={'scene-intent intent-'+intent}>{intent==='heavy'?'⚠ Сильний удар':intent==='curse'?'☠ Прокляття':'⚔ Атака'}</div></div>
   </div>
   <div className={'scene-impact '+(fx?'impact-'+fx:'')}></div>
   <div className="scene-turn-label">КАЕЛЬ · ХІД {turn}</div>
  </div>
  <div className="battle-legend"><span>⚔ Клинки — шкода</span><span>🛡 Щити — блок</span><span>✦ Руни — мана</span><span>✚ Серця — HP</span></div>
  <div className="match-grid">{board.map((row,r)=>row.map((t,c)=>{const i=p(r,c);return <button disabled={busy||!!result} key={i} className={'match-tile tile-'+t+(selected===i?' selected':'')} onClick={()=>tap(r,c)}>{icons[t]}</button>}))}</div>
  <p className="battle-hint">Обмінюй сусідні символи. Збери щонайменше три однакові, щоб атакувати або захиститися.</p>
 </>:<>
  <div className="battle-duel"><div className="combatant enemy-combatant"><div className={'enemy-art '+(fx==='hit'?'enemy-flash':'')}><img src={enemyImage} alt={enemyName}/></div><b className="combatant-name">{enemyName}</b><div className="hp-track enemy"><i style={{width:(enemyHp/130*100)+'%'}}/></div><small>{enemyHp}/130 HP</small><div className={'enemy-intent intent-'+intent}>{intent==='heavy'?'⚠ Готує сильний удар':intent==='curse'?'☠ Готує прокляття':'⚔ Готує атаку'}</div></div>
  <div className="combatant"><div className="player-emblem">♜</div><b className="combatant-name">Каель</b><div className="hp-track"><i style={{width:hp+'%'}}/></div><small>{hp}/100 HP</small><div className="mana-row">✦ Мана {mana}/5</div></div></div>
  <div className="tactical-actions"><button disabled={busy||!!result} onClick={()=>act('attack')}>⚔ <b>Швидкий удар</b><small>20 шкоди</small></button><button disabled={busy||!!result} onClick={()=>act('guard')}>🛡 <b>Захист</b><small>Блок 26 шкоди</small></button><button disabled={busy||!!result} onClick={()=>act('magic')}>✦ <b>Руна розлому</b><small>42 шкоди · 2 мани</small></button><button disabled={busy||!!result} onClick={()=>act('heal')}>✚ <b>Лікування</b><small>+28 HP · 1 мана</small></button></div>
 </>}
 <p className={'battle-message '+(fx?'message-'+fx:'')}>{message}</p>{result&&<button className="battle-result" onClick={()=>onComplete(result)}>{result==='win'?'Перемогу здобуто — продовжити сюжет →':'Прийняти поразку й продовжити →'}</button>}</section>
}
