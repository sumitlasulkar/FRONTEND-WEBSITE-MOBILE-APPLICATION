import React, { useContext, useEffect, useState } from "react"
import About from "./pages/About"
import Home from "./pages/Home"
import Contact from "./pages/Contact"
import {Route, Routes} from 'react-router-dom'
import Header2 from "./pages/Header2"
import Header from "./pages/Header"
import { DataContext } from "./contextapi/context"

const App = () => {

    const data = useContext(DataContext)
    console.log(data)
    return (
      <div>Hello</div>
    )

}


export default App
