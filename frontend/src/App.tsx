import { useEffect, useState } from 'react'
import { Activity, AlertTriangle, BarChart3, Bot, CheckCircle2, ChevronRight, Download, FileText, Search, Settings, ShieldCheck } from 'lucide-react'

type Kpi = {label:string; value:string; change:string}
type Overview = {title:string; subtitle:string; scenario:string; kpis:Kpi[]; trend:number[]; events:any[]; records:any[]}

function App() {
  const [data,setData] = useState<Overview|null>(null)
  const [question,setQuestion] = useState('Duplicate Starbucks charges')
  const [answer,setAnswer] = useState('')
  const [loading,setLoading] = useState(false)
  const [error,setError] = useState('')

  useEffect(() => {
    fetch('http://127.0.0.1:8110/api/overview').then(r=>r.json()).then(setData).catch(()=>setError('Backend unavailable'))
  }, [])

  async function investigate() {
    setLoading(true); setError(''); setAnswer('')
    try {
      const r = await fetch('http://127.0.0.1:8110/api/investigate', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({question})})
      if (!r.ok) throw new Error((await r.json()).detail || 'Investigation failed')
      const result = await r.json()
      setAnswer(result.answer)
    } catch(e:any) { setError(e.message) }
    finally { setLoading(false) }
  }

  const trend = data?.trend ?? []
  const width = 680, height = 190
  const points = trend.map((v,i) => `${i*(width/(trend.length-1))},${height-(v/100)*height}`).join(' ')

  return (
    <div className="shell">
      <aside>
        <div className="brand"><div className="brandmark"><Activity size={18}/></div><div><strong>Real-Time Voice Banking Agent</strong><span>Enterprise workspace</span></div></div>
        <nav>
          <button className="active"><BarChart3 size={17}/> Command center</button>
          <button><Search size={17}/> Investigations</button>
          <button><Bot size={17}/> AI workflow</button>
          <button><ShieldCheck size={17}/> Governance</button>
          <button><FileText size={17}/> Reports</button>
        </nav>
        <div className="synthetic">SIMULATED DATA</div>
      </aside>
      <main>
        <header><div><p>OPERATIONS / OVERVIEW</p><h1>Real-Time Voice Banking Agent</h1></div><div className="header-actions"><span className="live"><i/> All systems operational</span><button className="icon"><Settings size={17}/></button></div></header>
        {error && <div className="error"><AlertTriangle size={16}/>{error}</div>}
        <section className="kpis">{data?.kpis.map(k=> <article key={k.label}><span>{k.label}</span><div><strong>{k.value}</strong><em>{k.change}</em></div></article>)}</section>
        <section className="grid">
          <article className="panel analytics">
            <div className="panel-head"><div><span>ANALYTICS</span><h2>Operational signal</h2></div><button>Last 14 periods <ChevronRight size={14}/></button></div>
            <svg viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" aria-label="Operational trend chart">
              {[35,70,105,140,175].map(y=><line key={y} x1="0" x2={width} y1={y} y2={y} />)}
              <polyline points={points}/>
              {trend.map((v,i)=><circle key={i} cx={i*(width/(trend.length-1))} cy={height-(v/100)*height} r="3"/>)}
            </svg>
          </article>
          <article className="panel workflow">
            <div className="panel-head"><div><span>AI WORKFLOW</span><h2>Investigation status</h2></div><Bot size={18}/></div>
            <div className="steps">
              {data?.events.map((e,i)=><div className="step" key={i}><div className={e.status==="completed"?"done":"pending"}>{e.status==="completed"?<CheckCircle2 size={15}/>:<Activity size={15}/>}</div><div><strong>{e.name}</strong><span>{e.time}</span></div></div>)}
            </div>
          </article>
        </section>
        <section className="panel ask">
          <div className="panel-head"><div><span>AI INVESTIGATION</span><h2>Ask the enterprise assistant</h2></div></div>
          <div className="question-row"><input value={question} onChange={e=>setQuestion(e.target.value)} aria-label="Investigation question"/><button onClick={investigate} disabled={loading}>{loading?<span className="spinner"/>:<Bot size={16}/>} {loading?'Investigating':'Run investigation'}</button></div>
          {answer && <div className="answer"><div className="answer-label"><ShieldCheck size={16}/> Evidence-backed AI result</div><p>{answer}</p><button className="download"><Download size={15}/> Export report</button></div>}
        </section>
        <section className="panel records">
          <div className="panel-head"><div><span>DETAIL VIEW</span><h2>Priority review queue</h2></div><button>View all <ChevronRight size={14}/></button></div>
          <table><thead><tr><th>CASE</th><th>ENTITY</th><th>SIGNAL</th><th>CONFIDENCE</th><th>STATUS</th></tr></thead><tbody>{data?.records.map(r=><tr key={r.id}><td>{r.id}</td><td>{r.entity}</td><td><span className={'signal '+r.signal.toLowerCase()}>{r.signal}</span></td><td>{r.confidence}%</td><td>{r.status}</td></tr>)}</tbody></table>
        </section>
      </main>
    </div>
  )
}
export default App

