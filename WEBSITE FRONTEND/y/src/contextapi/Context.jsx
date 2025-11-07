import React, { createContext } from "react";


export const DataContext = createContext()

const Context = ({children}) => {
    const num  = 10;
    return (
        <div>
            <DataContext.Provider value={num}>
                {childer}
            </DataContext.Provider>
        
        </div>
    )
}
export default Context