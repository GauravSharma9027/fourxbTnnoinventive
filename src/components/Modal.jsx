import {useEffect} from 'react'
import {motion,AnimatePresence} from 'framer-motion'
import {useApp} from '../context'
import Button from './Button'
export default function Modal({open,onClose}){const {t}=useApp()
 useEffect(()=>{const k=e=>e.key==='Escape'&&onClose();addEventListener('keydown',k);return()=>removeEventListener('keydown',k)},[onClose])
 return <AnimatePresence>{open&&<motion.div className="fixed inset-0 z-[60] grid place-items-center bg-black/50 p-5 backdrop-blur-sm" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={onClose}>
  <motion.div role="dialog" aria-modal="true" onClick={e=>e.stopPropagation()} initial={{scale:.9,y:24,opacity:0}} animate={{scale:1,y:0,opacity:1}} exit={{scale:.95,opacity:0}} className="w-full max-w-md rounded-2xl bg-[var(--card)] p-8 text-center shadow-[0_30px_70px_-15px_rgba(0,0,0,.6),inset_0_1px_0_var(--hi)]">
   <h3 className="font-serif text-2xl text-[var(--fg)]">{t.demo[0]}</h3><p className="mt-3 text-[var(--mu)]">{t.demo[1]}</p><Button solid autoFocus onClick={onClose} className="mt-6">{t.demo[2]}</Button></motion.div></motion.div>}</AnimatePresence>}
