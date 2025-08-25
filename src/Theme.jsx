import './index.css'
import { useState } from 'react'

export const Theme = () => {
    let [Dark,Settheme] = useState(true)
    let Changeit = (()=>{
        Settheme(Dark ? false : true)
    })
    let Darktheme = {
        width : "100%",
        height : "100vh",
        backgroundColor: "black",
        color: "white",
        display: "flex",
        justifyContent: "center",
        alignItems: "center"
    }
    let Lighttheme = {
        width : "100%",
        height : "100vh",
        backgroundColor: "white",
        color: "black",
        display: "flex",
        justifyContent: "center",
        alignItems: "center"
    }
    let blackish = {
        backgroundColor: "white",
        color: "black",
    }
    let lightish = {
        backgroundColor: "black",
        color: "white",
    }

  return (
    <div style={Dark ? Darktheme : Lighttheme}>
         <button onClick={Changeit} style={Dark ? blackish : lightish} >{Dark ? "Light" : "Dark"}</button>
    </div>
  )
}
