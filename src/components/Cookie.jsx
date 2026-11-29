import {useState} from 'react'
import {motion,AnimatePresence} from 'framer-motion'
import {useApp} from '../context'
import Button from './Button'
export default function Cookie(){const {t}=useApp();const [o,setO]=useState(true)
 return <AnimatePresence>{o&&<motion.div initial={{y:40,opacity:0}} animate={{y:0,opacity:1}} exit={{y:40,opacity:0}} className="fixed bottom-20 left-5 z-50 max-w-xs rounded-2xl bg-[var(--card)] p-5 shadow-[0_20px_50px_-12px_rgba(0,0,0,.5),inset_0_1px_0_var(--hi)] md:bottom-5"><p className="text-sm text-[var(--mu)]">{t.cookie}</p><div className="mt-3 flex gap-2"><Button solid onClick={()=>setO(false)} className="!px-4 !py-2">{t.acc}</Button><Button outline onClick={()=>setO(false)} className="!px-4 !py-2">{t.dec}</Button></div></motion.div>}</AnimatePresence>}
