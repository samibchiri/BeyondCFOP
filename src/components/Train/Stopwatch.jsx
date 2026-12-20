import React, { use, useContext,useRef, useEffect, useState } from "react";


function Stopwatch({setStopTime,StartTimer,setStartTimer,stopTimer,setStopTimer,StopTimerKey,StopTimerCondition,InputRef,inputValueRef,onAnswerSubmit,resetTimer}){

    const [isRunning,setIsRunning]=useState(false)
    const [elapsedTime,setElapsedTime]=useState(0)
    const intervalIdRef=useRef(null)
    const startTimeRef=useRef(0)
    const [elapsedTimeOfBuffer,setElapsedTimeOfBuffer]=useState(0)
    const [bufferIsRunning,setBufferIsRunning]=useState(false)
    const timerBufferId=useRef(null)
    const startTimerBufferRef=useRef(0)
    const [bufferDisabled,setBufferDisabled]=useState(false)

    const BufferDuration=200

    const timerStartAllowedRef = useRef(false);

    useEffect(() => {
    if (StartTimer) {
        startTimeRef.current = Date.now();
        setIsRunning(true);
    }
}, [StartTimer]);

useEffect(() => {
    setElapsedTime(0);
}, [resetTimer]);

    useEffect(()=>{

        if(isRunning){
            intervalIdRef.current=setInterval(()=>{
                setElapsedTime(Date.now()-startTimeRef.current)
            },10)
        }
        return ()=>{
            clearInterval(intervalIdRef.current)
        }
    },[isRunning]);

    useEffect(()=>{
        if(bufferIsRunning){
            timerBufferId.current=setInterval(()=>{
                setElapsedTimeOfBuffer(Date.now()-startTimerBufferRef.current)
            },10)
        }
        return ()=>
            clearInterval(timerBufferId.current)
    },[bufferIsRunning]);

    useEffect(()=>{

        function StopTimerOrHold(e){

            console.log("StopTimerKey2",InputRef.current)
            
            
        
            const active=document.activeElement
            const isTyping =
            active.tagName === "INPUT" ||
            active.tagName === "TEXTAREA" ||
            active.isContentEditable;

            if (isTyping && !StopTimerKey) return;

            if (e.code=="Space"){
                e.preventDefault();
            }
        
        if (isRunning==true){
            console.log("StopTimerKey",inputValueRef,StopTimerKey,stopTimer)
            if(StopTimerKey){
                let inputValue
                if(e.code==StopTimerKey|| inputValueRef.current){
                    if(InputRef.current.value){
                        inputValue=InputRef.current.value
                    }
                    else if(inputValueRef.current){
                        inputValue=inputValueRef.current.toLowerCase()
                    }
                     console.log("StopTimerKey3",StopTimerCondition,inputValue)
                    if(StopTimerCondition.includes(inputValue.toLowerCase() )){
                            
                            setIsRunning(false)
                            let stopTime=elapsedTime
                            let answer = inputValue.toLowerCase();
                            setStopTime(stopTime)
                            setElapsedTimeOfBuffer(0)
                            timerStartAllowedRef.current = false;
                            setBufferDisabled(true)
                            onAnswerSubmit(answer, stopTime);
                            setStartTimer(false)
                            if(InputRef.current.value){
                                InputRef.current.value=""
                            }
                            
                            
                            if(stopTimer){
                                setStopTimer(false)
                            }
                            
                        }
                    }
                }
            else{
                console.log("StopTimerKey5",InputRef.current)
                if(InputRef?.current){
                    setIsRunning(false)
                    let stopTime=elapsedTime
                    let answer = InputRef?.current?.value
                    if(answer){
                        answer=answer.toLowerCase();
                    }
                    setStopTime(stopTime)
                    setElapsedTimeOfBuffer(0)
                    timerStartAllowedRef.current = false;
                    setBufferDisabled(true)
                    onAnswerSubmit(answer, stopTime);
                    setStartTimer(false)
                    setStopTimer(false)
                }

            }
           
        }
        else if (e.code=="Space" && bufferIsRunning==false &&bufferDisabled==false){
            setBufferIsRunning(true)
            startTimerBufferRef.current=Date.now()
            
        }

        }
        if(bufferIsRunning){

            if (elapsedTimeOfBuffer>BufferDuration){
                document.getElementsByClassName("TestTimer")[0].style.color="#0afa0a"
                setElapsedTime(0)
            }
            else{
                document.getElementsByClassName("TestTimer")[0].style.color="red"
            }
        }
        if(!bufferIsRunning){
            
            document.getElementsByClassName("TestTimer")[0].style.color="white"
            
        }
         function startTimer(e){
            
            if (isRunning==false){
            setBufferDisabled(false)
        }
            if (elapsedTimeOfBuffer>BufferDuration){
                timerStartAllowedRef.current = true;
            }
            setBufferIsRunning(false)
            
            const active=document.activeElement
            const isTyping =
            active.tagName === "INPUT" ||
            active.tagName === "TEXTAREA" ||
            active.isContentEditable;

            if (isTyping) return;

            if (e.code=="Space"){
                e.preventDefault();
            }
        if (e.code=="Space" && isRunning==false){
            
            if (timerStartAllowedRef.current==true){
    
                setIsRunning(true)
                startTimeRef.current=Date.now()
            }
            
        }
        
        

    }


    window.addEventListener("keydown",StopTimerOrHold)
    window.addEventListener("click",StopTimerOrHold)
        window.addEventListener("keyup",startTimer);
    return ()=> {window.removeEventListener("keydown",StopTimerOrHold);
    window.removeEventListener("click",StopTimerOrHold);
    window.removeEventListener("keyup",startTimer);
    }
}, [isRunning,bufferIsRunning,elapsedTime,elapsedTimeOfBuffer,bufferDisabled]
    
)
   
    function formatTime(){
        let minutes=Math.floor(elapsedTime/1000/60 %60)
        let seconds=Math.floor(elapsedTime/1000 %60)
        let milliseconds= Math.floor((elapsedTime %1000)/10)
        let timestring
        milliseconds=String(milliseconds).padStart(2,"0")
        if (minutes>0){
            timestring=`${minutes}:${seconds}.${milliseconds}`
        }
        else{
            timestring=`${seconds}.${milliseconds}`
        }
        return timestring
    }

    return (
        <>
        


        <h3 className="TestTimer">{formatTime()}
            

        </h3>
        </>
    )
}

export default Stopwatch