import {motion} from 'framer-motion'
export default function Button({children,solid,outline,href,onClick,className='',...p}){
 const M=href?motion.a:motion.button
 const look=solid?'btn bg-[var(--ac)] text-white':outline?'btn-o text-[var(--ac)]':''
 return <M href={href} onClick={onClick} whileHover={{y:-3,scale:1.04}} whileTap={{scale:.92,y:0}} transition={{type:'spring',stiffness:420,damping:18}} className={`inline-flex cursor-pointer items-center justify-center rounded-full px-6 py-3 text-sm font-medium ${look} ${className}`} {...p}>{children}</M>}
