const S={nl:'linear-gradient(#AE1C28 33%,#fff 33% 67%,#21468B 67%)',sr:'linear-gradient(#C6363C 33%,#0C4076 33% 67%,#fff 67%)'}
export default function Flag({l}){const c='inline-block h-4 w-6 rounded-[3px] ring-1 ring-black/20'
 if(l==='en')return <svg viewBox="0 0 60 40" className={c}><rect width="60" height="40" fill="#012169"/><path d="M0 0L60 40M60 0L0 40" stroke="#fff" strokeWidth="8"/><path d="M0 0L60 40M60 0L0 40" stroke="#C8102E" strokeWidth="3"/><path d="M30 0V40M0 20H60" stroke="#fff" strokeWidth="13"/><path d="M30 0V40M0 20H60" stroke="#C8102E" strokeWidth="8"/></svg>
 return <span className={c} style={{background:S[l]}}/>}
