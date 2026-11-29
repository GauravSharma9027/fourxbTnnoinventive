import {useState} from 'react'
import {motion,AnimatePresence} from 'framer-motion'
import {THEMES} from '../data/themes'
import {useApp} from '../context'
export default function DesignPicker(){const {d,setD}=useApp();const [o,setO]=useState(false)
 return <div className="relative">
  <AnimatePresence>{o&&<motion.div initial={{opacity:0,y:12,scale:.95}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:8}} className="absolute bottom-full right-0 mb-3 w-60 rounded-2xl bg-[#2A1206] p-2 shadow-[0_20px_40px_-10px_rgba(0,0,0,.6),inset_0_1px_0_rgba(255,255,255,.12)]">
   {THEMES.map((x,i)=><motion.button key={i} whileTap={{scale:.96}} onClick={()=>{setD(i);setO(false);window.scrollTo({top:0})}} className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-4 py-2.5 text-sm ${d===i?'bg-[#E8892B] text-[#2A1206]':'text-[#F6E9DC] hover:bg-white/10'}`}>{i+1}. {x.n}{d===i&&<span>✓</span>}</motion.button>)}</motion.div>}</AnimatePresence>
  <motion.button whileHover={{y:-2}} whileTap={{scale:.92}} onClick={()=>setO(!o)} aria-expanded={o} className="cursor-pointer rounded-full bg-[#2A1206] px-5 py-3 text-sm text-[#F6E9DC] shadow-[0_14px_30px_-8px_rgba(0,0,0,.6),inset_0_1px_0_rgba(255,255,255,.12)]">Design {d+1} {o?'▾':'▴'}</motion.button></div>}
