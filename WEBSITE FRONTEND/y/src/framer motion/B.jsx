import React from "react";
import {motion} from 'motion/react'

const B = () => {
    return (
        <div>
            <motion.div animate={{x:1200, rotate:360}}  transition={{duration:3, delay:4}}></motion.div>
        </div>
    )
}