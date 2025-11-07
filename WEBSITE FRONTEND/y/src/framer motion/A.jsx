import React from "react";
import {motion} from 'motion/react'

const A = () => {
    return (
        <div>
            <motion.div animate={{x:1200, rotate:360}}></motion.div>
        </div>
    )
}