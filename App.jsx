import React, { useState } from 'react';

const BRAND = {
  name: 'FACKTS AFRICA GROUP',
  tagline: "Africa’s Game, Africa’s Voice.",
  colors: {
    midnight: '#0D1B2A',
    gold: '#FFD700',
    red: '#D72638',
    silver: '#B0B0B0'
  }
};

const SAMPLE_VIDEOS = [
  {id: 'lLa3JxSXKOk', title: 'Court Takeover Highlight: Mix'},
  {id: 'mrOFSGD_qrA', title: '1 on 1 Matchup - Raw Footage'}
];

const SAMPLE_EVENTS = [
  {id:1, title:'Fackts Freestyle Night', date:'2025-09-12', location:'Nairobi', desc:'Open mic, cyphers & live DJs'},
  {id:2, title:'Court Takeover - Kisumu', date:'2025-10-05', location:'Kisumu', desc:'Local teams and 1v1 showdowns'}
];

const SAMPLE_LEADERBOARD = [
  {id:1, name:'Joe Millz', wins:12, losses:1},
  {id:2, name:'Amina K', wins:9, losses:4},
  {id:3, name:'Mwangi', wins:7, losses:5}
];

export default function App(){
  const [events] = useState(SAMPLE_EVENTS);
  const [leaderboard] = useState(SAMPLE_LEADERBOARD);
  const [videos] = useState(SAMPLE_VIDEOS);
  const theme = BRAND.colors;

  return (
    <div style={{background: theme.midnight, color: 'white', minHeight:'100vh', fontFamily:'Inter, system-ui, -apple-system, Segoe UI, Roboto'}}>
      <header style={{borderBottom:`4px solid ${theme.gold}`}} className="px-6 py-4 max-w-6xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-4">
          <img src="/assets/logo-main.png" alt="Fackts logo" style={{width:64, height:64, borderRadius:8}} />
          <div>
            <div style={{fontSize:20, fontWeight:800}}>{BRAND.name}</div>
            <div style={{fontSize:12, color:theme.silver}}>{BRAND.tagline}</div>
          </div>
        </div>
        <nav className="hidden md:flex gap-4 items-center" style={{color:theme.silver}}>
          <a href="#home" className="hover:underline">Home</a>
          <a href="#court" className="hover:underline">Court Takeovers</a>
          <a href="#music" className="hover:underline">Music</a>
          <a href="#events" className="hover:underline">Events</a>
          <a href="#shop" className="px-3 py-2 rounded" style={{background:theme.red, color:'white'}}>Shop</a>
        </nav>
      </header>

      <section id="home" className="max-w-6xl mx-auto px-6 py-16 flex flex-col md:flex-row items-center gap-8">
        <div style={{flex:2}}>
          <div style={{fontSize:48, fontWeight:900, color:theme.gold, lineHeight:1}}>{BRAND.name}</div>
          <div style={{fontSize:20, color:theme.silver, marginTop:8}}>{BRAND.tagline}</div>
          <p style={{marginTop:18, color:'#e6eef8', maxWidth:720}}>Fackts Africa is a dynamic sports and entertainment media startup based in Nairobi, Kenya, dedicated to telling Africa’s stories with authenticity, energy, and style. Through our flagship shows—Fackts Africa EPL, Fackts Africa NBA, and Fackts Africa Music—we spotlight the biggest moments in sports and the freshest voices in music.</p>
          <div style={{marginTop:20, display:'flex', gap:12}}>
            <a href="#court" className="px-5 py-3 rounded-md" style={{background:theme.gold, color:theme.midnight, fontWeight:700}}>Explore Court Takeovers</a>
            <a href="#music" className="px-5 py-3 rounded-md" style={{border:`2px solid ${theme.silver}`, color:theme.silver}}>Watch Music Segments</a>
            <a href="#events" className="px-5 py-3 rounded-md" style={{background:theme.red, color:'white', fontWeight:700}}>Upcoming Events</a>
          </div>
          <div style={{marginTop:24, display:'flex', gap:12, alignItems:'center'}}>
            <div style={{background:'#071224', padding:'8px 12px', borderRadius:8, color:theme.gold, fontWeight:700}}>LIVE</div>
            <div style={{color:theme.silver}}>Live scores & match updates coming soon — subscribe for notifications.</div>
          </div>
        </div>
        <div style={{flex:1, width:'100%'}}>
          <div style={{background:'#071224', padding:12, borderRadius:12}}>
            <img src="/assets/logo-alt.png" alt="Fackts alt logo" style={{width:'100%', borderRadius:8}} />
            <div style={{marginTop:12}}>
              <h4 style={{margin:0, color:theme.gold}}>Featured Video</h4>
              <div style={{marginTop:8}}>
                <VideoCard videoId={videos[0].id} title={videos[0].title} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="court" className="max-w-6xl mx-auto px-6 py-12" style={{background:'linear-gradient(180deg, rgba(13,27,42,0.95), rgba(5,10,18,0.95))'}}>
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:12}}>
          <h3 style={{color:theme.gold, margin:0}}>Court Takeovers & 1v1 Matchups</h3>
          <div style={{color:theme.silver}}>Showcasing street legends & official takeovers</div>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2">
            <div className="grid md:grid-cols-2 gap-4">
              {videos.map(v=> (
                <div key={v.id} className="p-3 rounded" style={{background:'#071224'}}>
                  <VideoCard videoId={v.id} title={v.title} />
                </div>
              ))}
            </div>
          </div>
          <aside style={{background:'#071224', padding:12, borderRadius:8}}>
            <h4 style={{color:theme.gold}}>1v1 Leaderboard</h4>
            <ol style={{marginTop:8}}>
              {leaderboard.map((p, idx)=> (
                <li key={p.id} style={{display:'flex', justifyContent:'space-between', padding:'8px 0', borderBottom:'1px solid rgba(255,255,255,0.03)'}}>
                  <div><strong>{idx+1}. {p.name}</strong><div style={{fontSize:12, color:theme.silver}}>W {p.wins} • L {p.losses}</div></div>
                  <div style={{color:theme.gold, fontWeight:800}}>{Math.round((p.wins/(p.wins+p.losses||1))*100)}%</div>
                </li>
              ))}
            </ol>
            <div style={{marginTop:12}}>
              <button className="px-4 py-2 rounded" style={{background:theme.red, color:'white'}}>Challenge a Champ</button>
            </div>
          </aside>
        </div>
      </section>

      <section id="music" className="max-w-6xl mx-auto px-6 py-12">
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:12}}>
          <h3 style={{color:theme.gold, margin:0}}>Fackts Music</h3>
          <div style={{color:theme.silver}}>Hood Rep • On Set na Millz • Music News</div>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          <div style={{gridColumn:'span 2'}}>
            <div style={{background:'#071224', padding:12, borderRadius:8}}>
              <h4 style={{color:theme.silver}}>On Set na Millz — Latest Episode</h4>
              <p style={{color:theme.silver}}>Short description of the show and why it matters — embed episodes here.</p>
            </div>
          </div>
          <div style={{background:'#071224', padding:12, borderRadius:8}}>
            <h4 style={{color:theme.gold}}>Hood Rep Drops</h4>
            <p style={{color:theme.silver}}>Limited drops and artist features — link to shop and exclusive downloads.</p>
            <div style={{marginTop:12}}>
              <a href="#shop" style={{padding:'8px 12px', background:theme.gold, color:theme.midnight, borderRadius:8, fontWeight:700}}>Shop Merch</a>
            </div>
          </div>
        </div>
      </section>

      <section id="events" className="max-w-6xl mx-auto px-6 py-12" style={{background:'rgba(255,255,255,0.02)'}}>
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:12}}>
          <h3 style={{color:theme.gold, margin:0}}>Upcoming Events</h3>
          <div style={{color:theme.silver}}>Book a Court Takeover • Host with Fackts</div>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {events.map(e=> (
            <div key={e.id} style={{background:'#071224', padding:12, borderRadius:8}}>
              <div style={{fontWeight:800, color:theme.gold}}>{e.title}</div>
              <div style={{color:theme.silver, fontSize:13}}>{e.date} • {e.location}</div>
              <p style={{color:'#dff0ff', marginTop:8}}>{e.desc}</p>
              <div style={{marginTop:10}}>
                <a href="#" style={{padding:'8px 12px', background:theme.red, color:'white', borderRadius:8}}>RSVP / Book</a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer className="mt-12" style={{background:BRAND.colors.midnight, borderTop:`1px solid rgba(255,255,255,0.03)`, padding:'24px 0'}}>
        <div className="max-w-6xl mx-auto px-6">
          <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', gap:20}}>
            <div>
              <div style={{fontWeight:800, color:theme.gold}}>{BRAND.name}</div>
              <div style={{color:theme.silver}}>{BRAND.tagline}</div>
            </div>
            <div style={{display:'flex', gap:12}}>
              <a href="#" style={{color:theme.silver}}>Instagram</a>
              <a href="#" style={{color:theme.silver}}>Twitter/X</a>
              <a href="#" style={{color:theme.silver}}>YouTube</a>
            </div>
          </div>
          <div style={{marginTop:18, color:theme.silver, fontSize:13}}>Built for Fackts Africa — live prototype. To update content, replace the hardcoded arrays or connect to Airtable/Google Sheets. Deploy this file as App.jsx in Vite or as a page in Next.js.</div>
        </div>
      </footer>
    </div>
  );
}

function VideoCard({videoId, title}){
  const thumb = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
  return (
    <div>
      <a href={`https://youtu.be/${videoId}`} target="_blank" rel="noreferrer">
        <img src={thumb} alt={title} style={{width:'100%', borderRadius:8}} />
      </a>
      <div style={{marginTop:8}}>
        <div style={{fontWeight:800}}>{title}</div>
        <div style={{color:'#9fb0c8', fontSize:13}}>Watch on YouTube</div>
      </div>
    </div>
  );
}