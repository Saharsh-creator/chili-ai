'use client';
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Flame, Send, Plus, BookOpen, Sparkles, PanelLeftClose, PanelLeft, Trash2 } from "lucide-react";

export default function ChiliChat() {
  const [study, setStudy] = useState(false);
  const [draft, setDraft] = useState("");
  const [sidebar, setSidebar] = useState(true);
  const [saved, setSaved] = useState<{id:string; title:string; messages:any[]}[]>([]);
  const bottom = useRef<HTMLDivElement>(null);
  const { messages, sendMessage, status, setMessages, error } = useChat({
    transport: new DefaultChatTransport({ api: "/api/chat", prepareSendMessagesRequest: ({ messages }) => ({ body: { messages, studyMode: study } }) }),
  });
  const busy = status === "submitted" || status === "streaming";
  useEffect(() => { bottom.current?.scrollIntoView({behavior:"smooth"}); }, [messages]);
  useEffect(() => {
    try { setSaved(JSON.parse(localStorage.getItem("chili-history") || "[]")); } catch {}
  }, []);
  useEffect(() => {
    if (messages.length) {
      const entry = { id:"current", title: String(messages.find(m=>m.role==="user")?.parts?.[0] && (messages.find(m=>m.role==="user")!.parts![0] as any).text || "New chat").slice(0,42), messages };
      const next = [entry, ...saved.filter(x=>x.id!=="current")].slice(0,20);
      setSaved(next);
      localStorage.setItem("chili-history", JSON.stringify(next));
    }
  }, [messages]);
  function newChat() { setMessages([]); }
  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!draft.trim() || busy) return;
    sendMessage({ text: draft.trim() });
    setDraft("");
  }
  return <main className="shell">
    {sidebar && <aside className="sidebar glass">
      <div className="brand"><span className="logo"><Flame size={22}/></span><b>chili<span>ai</span></b></div>
      <button className="newchat" onClick={newChat}><Plus size={17}/> New chat</button>
      <div className="side-label">RECENT CHATS</div>
      <div className="history">{saved.filter(x=>x.id!=="current").map(x=><button key={x.id} onClick={()=>setMessages(x.messages)}>{x.title}</button>)}</div>
      <div className="side-bottom">Made for curiosity <span>✦</span></div>
    </aside>}
    <section className="main">
      <header className="topbar">
        <button className="iconbtn" onClick={()=>setSidebar(!sidebar)} aria-label="Toggle sidebar">{sidebar?<PanelLeftClose/>:<PanelLeft/>}</button>
        <div className="topbrand"><Flame size={17}/> Chili AI</div>
        <div className="status"><i/> AI study companion</div>
      </header>
      <div className="chatarea">
        {messages.length===0 ? <div className="welcome">
          <div className="orb"><Flame size={34}/></div>
          <div className="eyebrow"><Sparkles size={14}/> YOUR PERSONAL AI COMPANION</div>
          <h1>What are we<br/><em>learning</em> today?</h1>
          <p>Ask anything, explore ideas, or turn on Study Mode for step-by-step help.</p>
          <div className="suggestions">
            {["Explain photosynthesis simply","Help me study for biology","Give me a geometry practice problem"].map(s=><button key={s} onClick={()=>sendMessage({text:s})}><Sparkles size={15}/>{s}</button>)}
          </div>
        </div> : <div className="messages">{messages.map(m=><div className={`message ${m.role}`} key={m.id}>
          <div className="avatar">{m.role==="assistant"?<Flame size={16}/>: "Y"}</div>
          <div className="bubble"><div className="role">{m.role==="assistant"?"CHILI AI":"YOU"}</div>
            {m.parts?.map((p:any,i:number)=>p.type==="text"?<ReactMarkdown remarkPlugins={[remarkGfm]} key={i}>{p.text}</ReactMarkdown>:null)}
          </div>
        </div>)}{busy&&<div className="typing"><span/> <span/> <span/></div>}<div ref={bottom}/></div>}
      </div>
      {error && <div className="error">Couldn't reach the AI. Check your connection and try again.</div>}
      <div className="composer-wrap">
        <button className={`study ${study?"active":""}`} onClick={()=>setStudy(!study)}><BookOpen size={15}/> Study Mode <span>{study?"ON":"OFF"}</span></button>
        <form className="composer glass" onSubmit={submit}>
          <textarea value={draft} onChange={e=>setDraft(e.target.value)} onKeyDown={e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();submit(e);}}} placeholder={study?"Ask Chili to teach you something...":"Message Chili AI..."} rows={1}/>
          <button className="send" disabled={!draft.trim()||busy} aria-label="Send message"><Send size={17}/></button>
        </form>
        <p className="disclaimer">Chili AI can make mistakes. Double-check important school information.</p>
      </div>
    </section>
  </main>;
}