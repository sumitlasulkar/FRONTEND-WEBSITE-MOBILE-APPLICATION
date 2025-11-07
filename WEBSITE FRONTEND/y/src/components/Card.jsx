import React from "react";

const Card = (props) => {

    console.log(props)
    return(
        <div> 
            <h2>username: {props.user}</h2>
            <h2>age: {props.age}</h2>
        </div>
    )
}

export default Card