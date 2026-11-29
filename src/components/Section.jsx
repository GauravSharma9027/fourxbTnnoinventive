import {motion} from 'framer-motion'
export const Reveal=({children,className='',delay=0})=><motion.div className={className} initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:'-80px'}} transition={{duration:.7,delay,ease:'easeOut'}}>{children}</motion.div>
export default function Section({id,title,lead,alt,children}){return(
<section id={id} className={`flex min-h-screen md:max-lg:min-h-0 items-center ${alt?'bg-[var(--alt)]':''}`}><div className="mx-auto w-full max-w-7xl px-6 md:px-12 py-16 md:py-20 md:max-lg:py-12">
 <Reveal><h2 className="max-w-3xl font-serif text-2xl leading-snug text-[var(--fg)] md:text-4xl">{title}</h2><p className="mt-3 max-w-xl text-base text-[var(--mu)]">{lead}</p></Reveal>
 <div className="mt-10">{children}</div></div></section>)}
