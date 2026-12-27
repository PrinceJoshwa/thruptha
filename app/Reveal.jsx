'use client'
import {motion,useReducedMotion} from 'motion/react'
export default function Reveal({children,className='',delay=0,from='up'}){
 const reduced=useReducedMotion()
 const offset=from==='left'?{x:-32}:from==='right'?{x:32}:{y:28}
 return <motion.div className={className} initial={reduced?false:{opacity:0,...offset}} whileInView={{opacity:1,x:0,y:0}} viewport={{once:true,amount:.12}} transition={{duration:reduced?0:.7,delay:reduced?0:delay,ease:[.22,1,.36,1]}}>{children}</motion.div>
}
