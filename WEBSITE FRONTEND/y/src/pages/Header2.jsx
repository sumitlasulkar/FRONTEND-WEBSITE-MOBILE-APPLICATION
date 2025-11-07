import React from "react";
import {Link} from 'react-router-dom'

const Header2 = () =>{
    return (
        <div>
            <Link to='/'>Home</Link>
            <Link to='/about'>About</Link>
            <Link to='/contact'>Contact</Link>
        </div>
    )
}

export default Header2