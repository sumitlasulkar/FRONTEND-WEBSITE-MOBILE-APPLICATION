import React from "react";
import {motion} from 'motion/react'


// keyframesin animation
const D = () => {
    return (
        <div>
            <motion.div initial={{x:0}} animate={{x:[0,800,800,0,0],y:[0,0,300,0,0]}}  transition={{duration:3, delay:4}}></motion.div>
        </div>
    )
}