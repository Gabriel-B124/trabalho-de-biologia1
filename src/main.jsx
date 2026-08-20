import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Dna, Microscope, Trophy, BookOpen, RotateCcw, ArrowRight,
  CheckCircle2, XCircle, Lightbulb, Layers3, ScanSearch, Sparkles
} from "lucide-react";
import "./styles.css";

const bases = { A: "T", T: "A", C: "G", G: "C" };

const chromosomePairs = [
  { pair: 1, a: 248, b: 241 },
  { pair: 2, a: 229, b: 225 },
  { pair: 3, a: 198, b: 194 },
  { pair: 4, a: 191, b: 188 },
  { pair: 5, a: 181, b: 177 },
  { pair: 6, a: 171, b: 167 },
  { pair: 7, a: 159, b: 154 },
  { pair: 8, a: 146, b: 142 },
  { pair: 9, a: 138, b: 133 },
  { pair: 10, a: 135, b: 130 },
  { pair: 11, a: 134, b: 128 },
  { pair: 12, a: 133, b: 126 },
  { pair: 13, a: 114, b: 109 },
  { pair: 14, a: 107, b: 103 },
  { pair: 15, a: 102, b: 98 },
  { pair: 16, a: 91, b: 87 },
  { pair: 17, a: 83, b: 79 },
  { pair: 18, a: 80, b: 76 },
  { pair: 19, a: 59, b: 56 },
  { pair: 20, a: 63, b: 58 },
  { pair: 21, a: 47, b: 44 },
  { pair: 22, a: 51, b: 48 },
  { pair: "X", a: 118, b: 108 }
];

const quiz = [
  {
    q: "Qual é a função principal do DNA?",
    options: ["Produzir energia", "Armazenar informação genética", "Transportar oxigênio", "Formar a parede celular"],
    answer: 1,
    explain: "O DNA armazena as instruções genéticas usadas pelo organismo."
  },
  {
    q: "O que é cromatina?",
    options: [
      "Somente o centrômero de um cromossomo",
      "DNA associado a proteínas, principalmente histonas",
      "Um tipo de RNA",
      "Uma célula especializada"
    ],
    answer: 1,
    explain: "Cromatina é o complexo formado por DNA associado a proteínas, especialmente histonas."
  },
  {
    q: "Um cromossomo duplicado em forma de X possui:",
    options: ["Duas cromátides-irmãs", "Quatro núcleos", "Duas moléculas de RNA", "Nenhum centrômero"],
    answer: 0,
    explain: "Após a duplicação do DNA, as duas cópias ficam unidas pelo centrômero."
  },
  {
    q: "O cariótipo humano normalmente apresenta:",
    options: ["23 cromossomos no total", "46 pares", "46 cromossomos organizados em 23 pares", "92 pares"],
    answer: 2,
    explain: "Células somáticas humanas normalmente possuem 46 cromossomos, organizados em 23 pares."
  },
  {
    q: "Qual alternativa representa corretamente uma base complementar?",
    options: ["A — C", "A — T", "G — T", "C — A"],
    answer: 1,
    explain: "No DNA, adenina (A) se pareia com timina (T), enquanto citosina (C) se pareia com guanina (G)."
  }
];

function App() {
  const [screen, setScreen] = useState("home");
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState({});
  const [sound, setSound] = useState(true);

  const award = (id, points) => {
    if (!completed[id]) {
      setCompleted(c => ({ ...c, [id]: true }));
      setScore(s => s + points);
    }
  };

  const reset = () => {
    setScore(0);
    setCompleted({});
    setScreen("home");
  };

  const stations = [
    { id: "dna", title: "Laboratório do DNA", icon: Dna, desc: "Monte a fita complementar.", points: 100 },
    { id: "chromatin", title: "Oficina da Cromatina", icon: Layers3, desc: "Descubra como o DNA se compacta.", points: 100 },
    { id: "chromosome", title: "Anatomia do Cromossomo", icon: ScanSearch, desc: "Identifique suas estruturas.", points: 100 },
    { id: "karyotype", title: "Desafio do Cariótipo", icon: Microscope, desc: "Organize os pares cromossômicos.", points: 150 },
    { id: "quiz", title: "Quiz do Geneticista", icon: Trophy, desc: "Teste o que você aprendeu.", points: 250 }
  ];

  return (
    <div className="app">
      <header className="topbar">
        <button className="brand" onClick={() => setScreen("home")}>
          <span className="brandIcon"><Dna size={24}/></span>
          <span>GENÉTICA<span className="accent"> QUEST</span></span>
        </button>
        <div className="topStats">
          <button className="scorePill" onClick={() => setScreen("quiz")}>
            <Trophy size={17}/> {score} XP
          </button>
          <button className="iconBtn" title="Alternar som" onClick={() => setSound(!sound)}>
            {sound ? "🔊" : "🔇"}
          </button>
          <button className="iconBtn" title="Reiniciar progresso" onClick={reset}><RotateCcw size={17}/></button>
        </div>
      </header>

      <main>
        {screen === "home" && <Home setScreen={setScreen} score={score} completed={completed} stations={stations}/>}
        {screen === "dna" && <DNA award={award} completed={completed} setScreen={setScreen}/>}
        {screen === "chromatin" && <Chromatin award={award} completed={completed} setScreen={setScreen}/>}
        {screen === "chromosome" && <Chromosome award={award} completed={completed} setScreen={setScreen}/>}
        {screen === "karyotype" && <Karyotype award={award} completed={completed} setScreen={setScreen}/>}
        {screen === "quiz" && <Quiz award={award} completed={completed} setScreen={setScreen}/>}
      </main>
      <footer>Genética Quest • Projeto educativo sobre DNA, cromatina, cromossomos e cariótipo</footer>
    </div>
  );
}

function Home({setScreen, score, completed, stations}) {
  const progress = Math.round(Object.keys(completed).length / stations.length * 100);
  return (
    <section className="home">
      <div className="hero">
        <div className="heroCopy">
          <div className="eyebrow"><Sparkles size={15}/> MISSÃO: GENETISTA</div>
          <h1>Do DNA ao<br/><span>cariótipo.</span></h1>
          <p>Explore estruturas microscópicas, complete desafios e descubra como a informação genética é organizada dentro das células.</p>
          <button className="primaryBtn" onClick={() => setScreen("dna")}>Começar missão <ArrowRight size={19}/></button>
        </div>
        <DNAGraphic/>
      </div>

      <div className="progressBox">
        <div>
          <span>PROGRESSO DA MISSÃO</span>
          <strong>{progress}% concluído</strong>
        </div>
        <div className="progress"><i style={{width: `${progress}%`}}/></div>
        <div className="xp">⭐ {score} XP</div>
      </div>

      <div className="sectionTitle"><div><small>ESTAÇÕES</small><h2>Explore o laboratório</h2></div></div>
      <div className="stationGrid">
        {stations.map((s, i) => {
          const Icon = s.icon;
          return (
            <button className={`station ${completed[s.id] ? "done" : ""}`} key={s.id} onClick={() => setScreen(s.id)}>
              <div className="stationNumber">0{i+1}</div>
              <div className="stationIcon"><Icon size={25}/></div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <div className="stationBottom">
                {completed[s.id] ? <span className="complete"><CheckCircle2 size={15}/> Concluído</span> : <span>+{s.points} XP</span>}
                <ArrowRight size={17}/>
              </div>
            </button>
          )
        })}
      </div>

      <div className="infoStrip">
        <BookOpen size={22}/>
        <div><strong>Como funciona?</strong><span>Aprenda a sequência DNA → cromatina → cromossomo → cariótipo através de desafios curtos.</span></div>
      </div>
    </section>
  );
}

function DNAGraphic() {
  const dots = Array.from({length: 9});
  return <div className="dnaHero" aria-hidden="true">
    <div className="dnaGlow"/>
    <div className="dnaHelix">
      {dots.map((_,i) => <div className="dnaPair" style={{"--i":i}} key={i}><b/><span/><b/></div>)}
    </div>
    <div className="codeBlock">A T G C<br/>T A C G<br/>G C A T</div>
  </div>
}

function Layout({children, title, subtitle, setScreen}) {
  return <section className="gamePage">
    <button className="backBtn" onClick={() => setScreen("home")}>← Voltar ao laboratório</button>
    <div className="gameHead"><div><small>MISSÃO</small><h1>{title}</h1><p>{subtitle}</p></div></div>
    {children}
  </section>
}

function DNA({award, completed, setScreen}) {
  const [sequence] = useState("ATGCCGTA");
  const [selected, setSelected] = useState([]);
  const [result, setResult] = useState(null);
  const target = sequence.split("").map(x => bases[x]);

  const choose = b => {
    if (result) return;
    const next = [...selected, b];
    setSelected(next);
    if (next.length === target.length) {
      const ok = next.every((v,i) => v === target[i]);
      setResult(ok);
      if (ok) award("dna", 100);
    }
  };
  return <Layout title="Laboratório do DNA" subtitle="Monte a fita complementar usando a regra de pareamento das bases." setScreen={setScreen}>
    <div className="conceptRow">
      <div className="conceptCard"><strong>A ↔ T</strong><span>Adenina pareia com Timina</span></div>
      <div className="conceptCard"><strong>C ↔ G</strong><span>Citosina pareia com Guanina</span></div>
    </div>
    <div className="dnaChallenge panel">
      <div className="challengeIntro"><span className="tag">DESAFIO 01</span><h2>Complete a molécula</h2><p>Observe a fita de cima e escolha a base que deve ficar embaixo.</p></div>
      <div className="sequenceRow">
        {sequence.split("").map((b,i)=><div className="baseBox" key={i}><b>{b}</b><small>{i+1}</small></div>)}
      </div>
      <div className="connector">⋮ ⋮ ⋮ ⋮ ⋮ ⋮ ⋮ ⋮</div>
      <div className="sequenceRow">
        {target.map((_,i)=><div className={`baseBox answer ${selected[i] ? "filled":""}`} key={i}><b>{selected[i] || "?"}</b><small>{i+1}</small></div>)}
      </div>
      {!result && <div className="baseButtons">{["A","T","C","G"].map(b=><button key={b} onClick={()=>choose(b)}>{b}</button>)}</div>}
      {result !== null && <Result ok={result} text={result ? "Excelente! Você completou a fita complementar." : "Quase! Algumas bases não combinaram. Tente novamente."} reset={()=>{setSelected([]);setResult(null)}} next={()=>setScreen("chromatin")}/>}
    </div>
    <div className="lesson">
      <h3>🧬 O que você aprendeu?</h3>
      <p>O DNA é uma molécula que armazena informações genéticas. Suas bases nitrogenadas formam pares específicos: <b>A-T</b> e <b>C-G</b>. A sequência dessas bases funciona como um código.</p>
    </div>
  </Layout>
}

function Chromatin({award, setScreen}) {
  const [stage, setStage] = useState(0);
  const stages = [
    {name:"DNA", text:"A molécula de DNA é extremamente longa.", visual:"dna"},
    {name:"Nucleossomos", text:"O DNA se enrola ao redor de proteínas chamadas histonas.", visual:"beads"},
    {name:"Cromatina", text:"Os nucleossomos formam uma estrutura de cromatina.", visual:"fiber"},
    {name:"Cromossomo", text:"Quando altamente compactada, a cromatina forma cromossomos visíveis durante a divisão celular.", visual:"chromosome"}
  ];
  const finish = () => { award("chromatin",100); setStage(4); };
  return <Layout title="Oficina da Cromatina" subtitle="Observe como o DNA é compactado progressivamente até formar um cromossomo." setScreen={setScreen}>
    <div className="packing panel">
      <div className="packingVisual">
        {stage < 4 ? <PackingVisual type={stages[stage].visual}/> : <PackingVisual type="chromosome"/>}
      </div>
      <div className="packingInfo">
        <span className="tag">ETAPA {Math.min(stage+1,4)} / 4</span>
        <h2>{stage < 4 ? stages[stage].name : "Missão concluída!"}</h2>
        <p>{stage < 4 ? stages[stage].text : "Você acompanhou a compactação do DNA até a forma altamente condensada do cromossomo."}</p>
        {stage < 3 && <button className="primaryBtn" onClick={()=>setStage(stage+1)}>Compactar <ArrowRight size={18}/></button>}
        {stage === 3 && <button className="primaryBtn" onClick={finish}>Concluir oficina <CheckCircle2 size={18}/></button>}
        {stage === 4 && <button className="secondaryBtn" onClick={()=>setScreen("chromosome")}>Próxima estação <ArrowRight size={18}/></button>}
      </div>
    </div>
    <div className="factGrid">
      <div><b>Histonas</b><span>Proteínas ao redor das quais o DNA se enrola.</span></div>
      <div><b>Cromatina</b><span>DNA associado a proteínas, organizado no núcleo.</span></div>
      <div><b>Compactação</b><span>Permite organizar uma molécula muito longa dentro da célula.</span></div>
    </div>
  </Layout>
}

function PackingVisual({type}) {
  if (type === "dna") return <div className="looseDna">{Array.from({length:12},(_,i)=><i key={i} style={{"--i":i}}/>)}</div>;
  if (type === "beads") return <div className="beads">{Array.from({length:10},(_,i)=><i key={i}><b/></i>)}</div>;
  if (type === "fiber") return <div className="fiber">{Array.from({length:8},(_,i)=><i key={i}><b/></i>)}</div>;
  return <div className="miniChromosome"><i/><i/><em/></div>;
}

function Chromosome({award, setScreen}) {
  const [selected, setSelected] = useState(null);
  const parts = [
    ["cromátide","Uma das duas cópias de um cromossomo duplicado."],
    ["centrômero","Região que mantém as cromátides-irmãs unidas."],
    ["telômero","Extremidade do cromossomo, associada à proteção do DNA."],
  ];
  const click = p => { setSelected(p); if (p === "centrômero") award("chromosome",100); };
  return <Layout title="Anatomia do Cromossomo" subtitle="Clique nas partes corretas do cromossomo e descubra suas funções." setScreen={setScreen}>
    <div className="anatomy panel">
      <div className="bigChromosome" onClick={()=>click("cromátide")}>
        <div className="chromArm leftArm"/><div className="chromArm rightArm"/>
        <button className="centromere" onClick={(e)=>{e.stopPropagation();click("centrômero")}}/>
        <button className="telomere t1" onClick={(e)=>{e.stopPropagation();click("telômero")}}/>
        <button className="telomere t2" onClick={(e)=>{e.stopPropagation();click("telômero")}}/>
      </div>
      <div className="anatomyInfo">
        <span className="tag">INTERAÇÃO</span><h2>Encontre o centrômero</h2>
        <p>Clique no pequeno ponto central onde as duas cromátides ficam unidas.</p>
        {selected && <div className={`callout ${selected==="centrômero"?"good":""}`}><strong>{selected}</strong><span>{parts.find(x=>x[0]===selected)[1]}</span></div>}
        {selected === "centrômero" && <button className="primaryBtn" onClick={()=>setScreen("karyotype")}>Desafio do cariótipo <ArrowRight size={18}/></button>}
      </div>
    </div>
    <div className="labelGrid">{parts.map(p=><div key={p[0]}><b>{p[0]}</b><span>{p[1]}</span></div>)}</div>
  </Layout>
}

function Karyotype({award, setScreen}) {
  const [cards, setCards] = useState(() => [...chromosomePairs].map((p,i)=>({id:i,pair:p.pair,size:p.a + Math.round(Math.random()*10)})).sort(()=>Math.random()-.5));
  const [placed, setPlaced] = useState({});
  const [selected, setSelected] = useState(null);
  const [wrong, setWrong] = useState(null);

  const place = pair => {
    if (!selected || placed[pair]) return;
    const card = cards.find(c=>c.id===selected);
    if (String(card.pair) === String(pair)) {
      setPlaced(x=>({...x,[pair]: card.id}));
      setSelected(null);
      setWrong(null);
      if (Object.keys(placed).length === chromosomePairs.length-1) award("karyotype",150);
    } else {
      setWrong(pair);
      setTimeout(()=>setWrong(null),650);
    }
  };
  const remaining = cards.filter(c=>!Object.values(placed).includes(c.id));
  return <Layout title="Desafio do Cariótipo" subtitle="Organize os cromossomos em seus pares. Dica: o tamanho ajuda a encontrar o par correspondente." setScreen={setScreen}>
    <div className="karyotype panel">
      <div className="karyotypeTop">
        <span className="tag">DESAFIO FINAL</span>
        <strong>{Object.keys(placed).length} / {chromosomePairs.length} pares organizados</strong>
      </div>
      <div className="pairGrid">
        {chromosomePairs.map(p=><button className={`pairSlot ${placed[p.pair]!==undefined?"filled":""} ${wrong===p.pair?"wrong":""}`} key={p.pair} onClick={()=>place(p.pair)}>
          <span>Par {p.pair}</span>
          <div className="slotChromos">
            <MiniChrom active={placed[p.pair]!==undefined}/>
            <MiniChrom active={placed[p.pair]!==undefined}/>
          </div>
        </button>)}
      </div>
      <div className="cardsTitle">Cromossomos disponíveis — clique em um e depois escolha o par</div>
      <div className="chromCards">
        {remaining.map(c=><button className={`chromCard ${selected===c.id?"selected":""}`} key={c.id} onClick={()=>setSelected(c.id)}>
          <MiniChrom/><span>{c.pair}</span><small>{c.size} px</small>
        </button>)}
      </div>
      {Object.keys(placed).length === chromosomePairs.length && <Result ok text="Cariótipo organizado! Em humanos, o cariótipo normalmente apresenta 46 cromossomos em 23 pares." reset={()=>setScreen("home")} next={()=>setScreen("quiz")}/>}
    </div>
    <div className="lesson"><h3>🔬 Cariótipo</h3><p>O cariótipo é a representação organizada dos cromossomos de uma célula, geralmente em pares e por tamanho. Em humanos, são <b>23 pares</b>: 22 pares autossômicos e 1 par sexual.</p></div>
  </Layout>
}

function MiniChrom({active=false}) { return <i className={`miniChrom ${active?"active":""}`}><b/><b/></i> }

function Quiz({award, setScreen}) {
  const [index,setIndex] = useState(0);
  const [selected,setSelected] = useState(null);
  const [hits,setHits] = useState(0);
  const done = index >= quiz.length;
  const answer = n => {
    if(selected !== null) return;
    setSelected(n);
    if(n===quiz[index].answer) setHits(h=>h+1);
  };
  const next = () => {
    if(index === quiz.length-1) {
      award("quiz",250);
      setIndex(quiz.length);
    } else {
      setIndex(i=>i+1); setSelected(null);
    }
  };
  if(done) return <Layout title="Resultado final" subtitle="Você chegou ao fim da missão genética." setScreen={setScreen}>
    <div className="resultPage panel">
      <div className="trophy">🏆</div><h2>{hits} / {quiz.length} acertos</h2>
      <p>{hits===quiz.length?"Perfeito! Você dominou os conceitos principais.":"Muito bom! Revise os conceitos e tente novamente para alcançar 100%."}</p>
      <button className="primaryBtn" onClick={()=>{setIndex(0);setSelected(null);setHits(0)}}>Refazer quiz <RotateCcw size={18}/></button>
      <button className="secondaryBtn" onClick={()=>setScreen("home")}>Voltar ao laboratório</button>
    </div>
  </Layout>;
  const q=quiz[index];
  return <Layout title="Quiz do Geneticista" subtitle="Cinco perguntas para testar sua missão." setScreen={setScreen}>
    <div className="quiz panel">
      <div className="quizTop"><span>PERGUNTA {index+1} / {quiz.length}</span><span>{hits} acertos</span></div>
      <div className="quizProgress"><i style={{width:`${((index)/quiz.length)*100}%`}}/></div>
      <h2>{q.q}</h2>
      <div className="options">{q.options.map((o,i)=><button className={selected!==null?(i===q.answer?"correct":i===selected?"incorrect":"dim"):""} onClick={()=>answer(i)} key={o}>{String.fromCharCode(65+i)} <span>{o}</span>{selected!==null && i===q.answer?<CheckCircle2/>:selected===i?<XCircle/>:null}</button>)}</div>
      {selected!==null && <div className="explain"><Lightbulb size={20}/><div><b>{selected===q.answer?"Correto!":"Não foi dessa vez."}</b><span>{q.explain}</span></div><button onClick={next}>{index===quiz.length-1?"Ver resultado":"Próxima"} <ArrowRight size={16}/></button></div>}
    </div>
  </Layout>
}

function Result({ok=true,text,reset,next}) {
  return <div className={`result ${ok?"good":"bad"}`}>
    {ok?<CheckCircle2/>:<XCircle/>}<div><strong>{ok?"Mandou bem!":"Tente novamente"}</strong><span>{text}</span></div>
    {!ok && <button onClick={reset}>Recomeçar</button>}
    {ok && next && <button onClick={next}>Continuar <ArrowRight size={16}/></button>}
  </div>
}

createRoot(document.getElementById("root")).render(<App />);
