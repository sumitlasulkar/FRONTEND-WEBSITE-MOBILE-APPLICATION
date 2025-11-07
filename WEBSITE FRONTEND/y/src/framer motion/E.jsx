import React from "react";
import {motion,useScroll} from 'motion/react'


// drag animations when hover by mouse and click animation and drag animation
const E = () => {
    return (
        <div>
            <motion.div whileHover={{color:'green'}} whileTap={{scale;0.8}}></motion.div>
            <motion.div drag ></motion.div>
            <motion.div drag whileDrag={{scale:0.8}}></motion.div>
            <motion.div drag whileDrag={{scale:0.8} }></motion.div>
            <motion.div style={{scaleX:scrollYProgress}}></motion.div>
        </div>
    )
}