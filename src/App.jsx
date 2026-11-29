import {useState,useEffect} from 'react'
import {MotionConfig} from 'framer-motion'
import {Ctx} from './context'
import {T} from './data/content'
import {X} from './data/extra'
import {THEMES} from './data/themes'
import Header from './components/Header'
import Footer from './components/Footer'
import DesignPicker from './components/DesignPicker'
import Modal from './components/Modal'
import Cookie from './components/Cookie'
import Hero from './sections/Hero'
import Shop from './sections/Shop'
import Steel from './sections/Steel'
import Find from './sections/Find'
import Info from './sections/Info'
import TrainingLux from './sections/TrainingLux'
import AboutLux from './sections/AboutLux'
import {FONTS} from './data/fonts'
import ServiceDark from './sections/ServiceDark'
import TrainingDark from './sections/TrainingDark'
import WarrantyDark from './sections/WarrantyDark'
import FontPicker from './components/FontPicker'
import Faq from './sections/Faq'
import Contact from './sections/Contact'
const DEMO=true // set to false to remove the design picker
const saved=()=>{try{return localStorage.getItem('lang')}catch{return null}}
export default function App(){
 const [lang,setLang]=useState(()=>T[saved()]?saved():'nl');const [d,setD]=useState(0);const [m,setM]=useState(false);const [fi,setFi]=useState(2);const th=THEMES[d];const lux=d===0
 useEffect(()=>{document.documentElement.lang=lang;document.title=X[lang].title;try{localStorage.setItem('lang',lang)}catch{}},[lang])
 useEffect(()=>{const f=FONTS[fi],r=document.documentElement.style;r.setProperty('--fh',f.fh);r.setProperty('--fb',f.fb);r.setProperty('--fw',f.fw);r.setProperty('--ls',f.ls)},[fi])
 const vars={'--bg':th.bg,'--alt':th.alt,'--fg':th.fg,'--mu':th.mu,'--ac':th.ac,'--card':th.card,'--r':th.r,'--sh':th.sh,'--shh':th.shh,'--hi':th.hi,'--ins':th.ins,'--ln':th.dark?'#3A2415':'#E6D6C4'}
 return <MotionConfig reducedMotion="user"><Ctx.Provider value={{lang,setLang,d,setD,fi,setFi,th,t:{...T[lang],...X[lang]},demo:()=>setM(true)}}>
  <div style={vars} className="bg-[var(--bg)] text-[var(--fg)]"><Header/>
   <main key={d}><Hero/><Shop/><Steel/><Find/><Info k="craft" alt/>{lux?<Info k="service" steps ctaKey="sv"/>:<ServiceDark/>}{lux?<TrainingLux/>:<TrainingDark/>}<Info k="care" rf/>{lux?<Info k="warranty" alt link ctaKey="wb"/>:<WarrantyDark/>}<AboutLux/><Faq/><Contact/></main>
   <Footer/>{DEMO&&<div className="fixed bottom-5 right-5 z-50 flex items-end gap-3"><FontPicker/><DesignPicker/></div>}<Cookie/><Modal open={m} onClose={()=>setM(false)}/></div></Ctx.Provider></MotionConfig>}
