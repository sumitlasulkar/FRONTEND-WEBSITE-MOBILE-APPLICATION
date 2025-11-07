import React from "react";
import {motion} from 'motion/react'

const C = () => {
    return (
        <div>
            <motion.div initial={{x:0}} animate={{x:1200, rotate:360}}  transition={{duration:3, delay:4}}></motion.div>
        </div>
    )
}