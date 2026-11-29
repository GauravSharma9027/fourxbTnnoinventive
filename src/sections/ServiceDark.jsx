import {useApp} from '../context'
import Section,{Reveal} from '../components/Section'
import Button from '../components/Button'
export default function ServiceDark(){const {t,demo}=useApp();const [title,lead,items]=t.service
 return <Section id="service" title={title} lead={lead}><div className="relative grid gap-10 md:grid-cols-4">
  <div className="absolute left-5 right-[4%] top-5 hidden h-px bg-gradient-to-r from-[var(--ac)] to-transparent md:block"/>
  {items.map((x,i)=><Reveal key={i} delay={i*.12}><div className="relative flex gap-5 md:block"><span className="relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[var(--ac)] font-serif text-[#140B07] shadow-[0_0_24px_rgba(232,137,43,.55)]">{i+1}</span><div className="md:mt-6"><h3 className="font-medium text-[var(--fg)]">{x[0]}</h3><p className="mt-2 text-[var(--mu)]">{x[1]}</p></div></div></Reveal>)}</div>
  <div className="mt-10"><Button solid onClick={demo}>{t.sv}</Button></div></Section>}
