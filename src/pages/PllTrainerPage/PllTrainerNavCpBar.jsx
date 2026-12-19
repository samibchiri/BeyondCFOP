import React, { useContext, useState, useEffect } from "react"; // removed 'use'

import { ThemeContext } from '../../context/DarkThemeContext.jsx';

import '../../styling/index.css';

function NavCpBar({showPllGrid,setShowPllGrid,altOll}){
    
       const ContinueButtonstyle = {
        alignItems: "center",
        fontWeight: "bold",
        borderWidth: "2px",
        height: "50px"
    }

    const { darkMode } = useContext(ThemeContext)

    console.log("ShowNavCpBar")
    
    const [navClicked,setNavClicked]= useState(false)


    const handleNavClicked = (Location)=>{

        console.log("NavClicked")
        setNavClicked(true)
        if(Location=="Cp"){
            setShowPllGrid("Cp")
        }
        if(Location=="Bar"){
            setShowPllGrid("Bar")
        }
        if(Location=="Alt"){
            setShowPllGrid("Alt")
        }
        setTimeout(() => {
            console.log("NavClicked2")
            setNavClicked(false)
        }, 0);
    }

    console.log("Buttons",navClicked,showPllGrid)
    return (

    <div className="NavCpBarCont">
        <button onClick={()=>{handleNavClicked("Cp")}} className={`${darkMode ? "btn-dark border-3 btn-back-dark" : "btn-secondary border-3 border-dark btn-back-light"} border border-2 btn `}
        style={{
            ...ContinueButtonstyle,

            "--bs-border-style": "solid",
            "--bs-border-color": "white",
            "--bs-btn-hover-border-color": "red",
            "--bs-btn-focus-border-color": "red",
            "--bs-btn-active-border-color": "red",
            
        }}
        disabled={navClicked|| (showPllGrid=="Cp")}
        >
        <h3 className="ContinueRecTrainCont">Show Cp Rec</h3>
    </button>
        <button onClick={()=>{handleNavClicked("Bar")}} className={`${darkMode ? "btn-dark border-3 btn-back-dark" : "btn-secondary border-3 border-dark btn-back-light"} border border-2 btn `}
        style={{
            ...ContinueButtonstyle,

            "--bs-border-style": "solid",
            "--bs-border-color": "white",
            "--bs-btn-hover-border-color": "red",
            "--bs-btn-focus-border-color": "red",
            "--bs-btn-active-border-color": "red",
        }}
        disabled={navClicked || (showPllGrid=="Bar")}
        >
            
        <h3 className="ContinueRecTrainCont">Show Bar Rec</h3>
        
    </button>

    <button onClick={()=>{handleNavClicked("Alt")}} className={`${darkMode ? "btn-dark border-3 btn-back-dark" : "btn-secondary border-3 border-dark btn-back-light"} border border-2 btn `}
        style={{
            ...ContinueButtonstyle,

            "--bs-border-style": "solid",
            "--bs-border-color": "white",
            "--bs-btn-hover-border-color": "red",
            "--bs-btn-focus-border-color": "red",
            "--bs-btn-active-border-color": "red",
        }}
         disabled={altOll || navClicked || (showPllGrid=="Alt")}
        >
            
        <h3 className="ContinueRecTrainCont">Show Alt Bar Rec</h3>
        
    </button>
    </div>
    )
     
}

export default NavCpBar