
import React, { useContext, useState, useEffect, useRef } from "react"; // removed 'use'
import { FaChevronDown, FaChevronRight } from 'react-icons/fa';
import CaseImage from "../../components/Oll/cubing/cubeImage.jsx";

import TestPage from '../TestPage/TestPage.jsx';
import CornerPermutationPage from '../CpPage/CornerPermutationPage.jsx';
//import ArrowDataGenerator from '../../dataGeneration/ArrowDataGenerator.jsx'
import cpllCaseSet from "../../data/cpllCaseSet.js";
import eollCaseSet from "../../data/eollCaseSet.js";
import epllCaseSet from "../../data/epllCaseSet.js";
import f2lCaseSet from "../../data/f2lCaseSet.js";
import ocllCaseSet from "../../data/ocllCaseSet.js";
import ollCaseSet from "../../data/ollCaseSet.js";
import pllCaseSet from "../../data/pllCaseSet.js";
import BarPersevation from '../BarPersevationPage/BarPersevationPage.jsx';
import ShowBarFullHint from "../BarTrainerPage/BarTrainerAnsPopup.jsx";
import ShowCpFullHint from "./CpTrainerAnsPopup.jsx";
import ShowPllFullHint from "../PllTrainerPage/PllTrainerAnsPopup.jsx";

import AlgDisplayPage from "../AlgTrainerPage/AlgDisplayPage.jsx";

// Bootstrap CSS fir-st
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { FaIcon } from '../../assets/fontAwesome.js';

// Your custom CSS after Bootstrap
import '../../styling/App.css';
import '../../styling/index.css';
import '../../styling/PopUp.css';

import { useLiveQuery } from "dexie-react-hooks";
import { db } from '../../data/NewGeneratedData/db.js';

import {sortOlls} from "../../context/OllContext.jsx"

import { ThemeContext } from '../../context/DarkThemeContext.jsx';
import ShowAlgCard from "../TrainSelectPage/cardPopUp.jsx";
import Bar6Grid from "../BarPersevationPage/Bar6Grid.jsx";

import Stopwatch from '../../components/Train/Stopwatch.jsx';

import BarPersevationOverlay from "../../1OllBarInfo.jsx";
import { useWindowWidthLogic } from "../BarPersevationPage/BarPersevationLogic.jsx";

import { useNavigate } from "react-router-dom";
import useWindowDimensions from "../../hooks/useWindowDimensions.jsx";

export default function CpTrainerPage(){
    const { darkMode } = useContext(ThemeContext)
    const [caseClicked, setCaseClicked] = useState(false)
    const [buttonClicked, setButtonClicked] = useState(false)
    const [cpClicked, setCpClicked] = useState(false)
    const [barClicked, setBarClicked] = useState(false)
    const [caseItem, setCaseItem] = useState()
    const [showPopUpCard, setShowPopUpCard] = useState([])

    const [ollOptions, setOllOptions] = useState([])
    const [pllOptions, setPllOptions] = useState([])
    
    // const [randomOllNumber,setRandomOllNumber]=useState(Math.ceil(Math.random() * 57))
    // const [randomOllNumber,setRandomOllNumber]=useState(27)
    const ollNumberRef= useRef(null)
    const ollAlgNumberRef= useRef(null)
    const pllNumberRef= useRef(null)
    const pllAlgNumberRef= useRef(0)


    // const [ollAlgNumber,setOllAlgNumber]=useState(0)
    // const [randomPllNumber,setRandomPllNumber]=useState(Math.floor(Math.random() * 21))
    //     const [randomPllNumber,setRandomPllNumber]=useState(0)
    // const [pllAlgNumber,setPllAlgNumber]=useState(0)

    const [randomOllIndex,setRandomOllIndex]= useState(0)
    const [randomPllIndex,setRandomPllIndex]= useState(0)

    const [showQuestion, setShowQuestion] = useState(false)
    const [startTimer, setStartTimer] = useState(false)
    const [resetTimer, setResetTimer] = useState(false)
    const [stopTime, setStopTime] = useState(0)

    const cpPositionRef = useRef(null);
    const inputValueRef=useRef(null)
    const ContinueButtonAutofocusRef = useRef(null);

    const userAnswersRef = useRef(null);
    const scoreRef = useRef(0);
    const questionNumRef = useRef(0);
    const TestAnswersRef = useRef(        //Score, Time, Situation, Oll, OllAlgNumber, Pll, PllAlgNumber,BackgroundColor
        Array.from({ length: 20 }, () => [null, null, null, null, null, null, null, null]));
    const allScoreRef= useRef(Array.from({ length: 20 }, () => [null]))
    const allTimeRef= useRef(Array.from({ length: 20 }, () => [null]))
    
    const navigate = useNavigate();
    
    const buttonStyle = {
        width: "85%",
        height: "15vh",
        minHeight: "100px",
        color: darkMode ? "#ffffffff" : "#000000ff", // dark text for light grey, white text for dark




    };

    console.log("Stop Time:", stopTime)

    const BackButtonstyle = {
        width: "75px",
        height: "40px",
        alignItems: "center",
        fontWeight: "bold",
        borderWidth: "2px",

    }

    const HintButtonstyle = {
        width: "75px",
        height: "40px",
        alignItems: "center",
        fontWeight: "bold",
        borderWidth: "2px",
        
    }

    const ContinueButtonstyle = {
        alignItems: "center",
        fontWeight: "bold",
        borderWidth: "2px",
        height: "50px",
    }


    const tableCellDark = {
        backgroundColor: "#ffffff"
    }

    const tableCellLight = {
        backgroundColor: "#000000"

    }

    const dbOllCaseSet = useLiveQuery(()=>{
          if (ollNumberRef.current == null) return ;
          return db.olls.where("ollNumber").equals(ollNumberRef.current).toArray().then(arr => arr.sort(sortOlls));;
        },[ollOptions]
      );

    const [selectedCaseSet, setSelectedCaseSet] = useState(ollCaseSet)

    let AllCases = [cpllCaseSet, eollCaseSet, epllCaseSet, f2lCaseSet, ocllCaseSet, ollCaseSet, pllCaseSet]

    let dCrossShown = true

    const { xs } = useWindowDimensions();
    const cubeImageSize = xs ? "100" : "120";

    const [cubeSize, setCubeSize] = useState(200);
    const [popupCubeSize, setPopupCubeSize] = useState(200)
    console.log("CuSize",cubeSize)
    const [openGroups, setOpenGroups] = useState({});
    const [selectedAlg, setSelectedAlg] = useState([])
    const [algCasesSet, setAlgCasesSet] = useState(ollCaseSet)
    const [AlgGroups, setAlgGroups] = useState([]);

    const [cpSameOpp,setCpSameOpp] = useState(false)
    const [recAnswered,setRecAnswered] = useState(false)

    // const AUFIndex= useRef(Math.floor(Math.random() * 4)+2)
    const AUFIndex= useRef(2)

    

    let pllIndexDict = {
    0: "E",
    1: "Na",
    2: "Nb",
    3: "V",
    4: "Y",
    5: "H",
    6: "Ua",
    7: "Ub",
    8: "Z",
    9: "F",
    10: "T",
    11: "Aa",
    12: "Ab",
    13: "Ja",
    14: "Jb",
    15: "Ra",
    16: "Rb",
    17: "Ga",
    18: "Gb",
    19: "Gc",
    20: "Gd"
};

let validInputs=["Q","W","E","A","S","D"]

let reversedPllIndexDict = Object.fromEntries(
    Object.entries(pllIndexDict).map(([key, value]) => [value, Number(key)])
);

console.log("Reversed",reversedPllIndexDict)

    useEffect(() => {
        if (recAnswered) {
            const timer = setTimeout(() => {
                    ContinueButtonAutofocusRef.current?.focus();
            }, 500);

            return () => clearTimeout(timer);
        }
        
    }, [recAnswered]);

    useEffect(()=>{
        // console.log("ChangedRecAnswered2",stopTime)
            // if(cpPositionRef.current){
            //     userAnswersRef.current= cpPositionRef.current.value.toLowerCase()
            // }
            if(stopTime>0){

            
            console.log("ChangedRecAnswered",AUFIndex.current,stopTime,userAnswersRef.current)
            // randomPllNumber = Math.floor(Math.random() * 21);

            
            scoreRef.current =  0
            let AUFIndexDict={
                0: "e",
                1: "q",
                2: "a",
                3: "d",
                4: "s",
                5: "w"
            }
            if(userAnswersRef.current==AUFIndexDict[AUFIndex.current]){
                scoreRef.current = 10
            }

            let BackgroundColorDict = {
                0: "rgb(206, 45, 45)",
                5: "rgb(197, 134, 17",
                10: "rgb(29, 148, 62)",
            }
            let BackgroundColor = BackgroundColorDict[scoreRef.current]
                                                            //Score, Time, Situation, Oll, OllAlgNumber, Pll, PllAlgNumber,BackgroundColor
            console.log("StoredPll",pllNumberRef.current,pllIndexDict[pllNumberRef.current])
            
            TestAnswersRef.current[questionNumRef.current] = [scoreRef.current,stopTime,AUFIndex.current, ollNumberRef.current, ollAlgNumberRef.current, pllNumberRef.current, pllAlgNumberRef.current,BackgroundColor];
            allScoreRef.current[questionNumRef.current]=scoreRef.current
            allTimeRef.current[questionNumRef.current]=stopTime
            console.log("StoredTestAns",allScoreRef.current,TestAnswersRef.current)
            questionNumRef.current+=1
            
            setStopTime(0)
            inputValueRef.current=""
        }
    },[stopTime])

    useEffect(() => {
    if (showQuestion && !recAnswered) {
        cpPositionRef.current?.focus();
    }
}, [showQuestion, recAnswered]);


useEffect(()=>{
    setRandomOllIndex(Math.floor(Math.random()*ollOptions.length))
    // setRandomOllIndex(0)
},[ollOptions])
useEffect(()=>{
    setRandomPllIndex(Math.floor(Math.random()*pllOptions.length))
    // setRandomPllIndex(0)
},[pllOptions])

    // randomOllNumber.current = Math.ceil(Math.random() * 57);
    // console.log("Random",pllCaseSet.cases)

    // randomPllNumber = Math.floor(Math.random() * 21);
    // console.log("Random",randomOllNumber)


    // let pll=pllCaseSet.cases[randomPllNumber].algs[0]
    let pll= pllOptions?.[randomPllIndex]
    // let diagPlls=["E","Na","Nb","V","Y"]
    // console.log("AUFINdex2",AUFIndex.current,pllIndexDict[randomPllNumber])
    console.log("PLLCases",randomPllIndex,pllCaseSet.cases,pll)
    if(pllOptions.length>0){
            pllNumberRef.current=reversedPllIndexDict[pll.name.split(" ")[0]]

   
    if(pllOptions[randomPllIndex].group=="EPLL"){
        AUFIndex.current=0
    }
    else if(pllOptions[randomPllIndex].group=="Diag"){
        AUFIndex.current=1
    }
    else{
        //AUFIndex Changed upon continue click
    }
     }

    const ComputeAvgArray = ((array,sliceLength)=>{

        let slicedArr = [...array].slice(0, sliceLength);

        let average = slicedArr.length > 0? slicedArr.reduce((sum, num) => sum + num, 0) / slicedArr.length: 0;
        if(sliceLength==0){
            average=0
        }
        return average
    })

    useEffect(()=>{
        setCaseItem(pllCaseSet)
    },[])

    const toggleSelectedAlg = (alg => {



        if (!(selectedAlg.includes(alg))) {
            setSelectedAlg((prev) => [...prev, alg])
        }
        else {
            setSelectedAlg((prev) => [...prev].filter(item => item !== alg))
        }

    })

    const CheckGroupSelected = (group) => {

        let ChosenGroupAlgs = []

        algCasesSet.cases.forEach((alg) => {
            if (alg.group == group) {
                ChosenGroupAlgs.push(alg)
            }
        })
        const GroupAlgsInSelected = ChosenGroupAlgs.every((alg) => selectedAlg.includes(alg))

        return GroupAlgsInSelected
    }
    const toggleSelectedAlgGroup = (group => {


        let ChosenGroupAlgs = []

        algCasesSet.cases.forEach((alg) => {
            if (alg.group == group) {
                ChosenGroupAlgs.push(alg)
            }
        })
        console.log("Groups")
        console.log(ChosenGroupAlgs)
        const GroupAlgsInSelected = ChosenGroupAlgs.every((alg) => selectedAlg.includes(alg))
        if (GroupAlgsInSelected) {
            setSelectedAlg((prev) => prev.filter((item) => !ChosenGroupAlgs.includes(item)))
        }
        else {

            let AlgsToAdd = ChosenGroupAlgs.filter((item) => !selectedAlg.includes(item))


            setSelectedAlg((prev) => [...prev, ...AlgsToAdd])
        }
        console.log(selectedAlg)
    })


    const toggleGroup = (group) => {
        setOpenGroups((prev) => {


            if (!(group in openGroups)) {

                return { ...prev, [group]: true };
            }
            else {
                return { ...prev, [group]: !prev[group] }
            }

        })

    };


    const AreAllAlgsChecked = () => {
        if (!algCasesSet) return false;
        return algCasesSet.cases.every(alg => selectedAlg.includes(alg))

    }


    const CheckAllAlgs = () => {

        if (AreAllAlgsChecked()) {
            setSelectedAlg([])
        }
        else {
            setSelectedAlg([...algCasesSet.cases])
        }
    }

    const DissableLearnBtn = () => {

        if (selectedAlg.length > 0) {
            return false
        }
        else {
            return true
        }
    }


    const DissableTestBtn = () => {

        if (selectedAlg.length > 1) {
            return false
        }
        else {
            return true
        }
    }
    const handleAlgCardShown = (alg) => {
        console.log("HandleShown",alg)
        // console.log(alg)
        if(showPopUpCard.length>0){
            setShowPopUpCard([])
        }
        else{
            setShowPopUpCard([alg])
        }
     
    }

    // useEffect(()=> {
    //     if(caseItem){
    //         if(caseItem.details.id=="oll"){
    //             setSelectedCaseSet({
    //                 dbOllCaseSet,
    //                 details: {
    //                     id: "oll"
    //                 }
    //             });
    //         }
    //         else{
    //             setSelectedCaseSet(caseItem)
    //         }
    //     setOpenGroups([])
    //     setSelectedAlg([])
    //     setAlgCasesSet(caseItem)
    //     setAlgGroups([... new Set(caseItem.cases.map(alg => alg.group))])
    //     }
    // },[caseItem,dbOllCaseSet])

    // const handleAlgCaseSetClicked = (caseItem) => {
    //     console.log("Case",dbOllCaseSet)
    //     setCaseClicked(!caseClicked)
    //     if(caseItem.details.id=="oll"){
    //         setSelectedCaseSet({
    //             dbOllCaseSet,
    //             details: {
    //                 id: "oll"
    //             }
    //         });
    //     }
    //     else{
    //         setSelectedCaseSet(caseItem)
    //     }
        
    //     setOpenGroups([])
    //     setSelectedAlg([])
    //     setAlgCasesSet(caseItem)
    //     setAlgGroups([... new Set(caseItem.cases.map(alg => alg.group))])
    // }

    const TestButtonClick = () => {
        setCaseClicked(prev => !prev)
        setButtonClicked(prev => !prev)

    }

    const handleBackClicked = ()=>{
        navigate("/train")
    }

    const handleHintClicked = ()=>{
        setCpSameOpp(!cpSameOpp)
    }

    const handleContinueClicked = ()=>{
        setStartTimer(true); 
        setRecAnswered(false); 
        setResetTimer(true)
        userAnswersRef.current=""
        AUFIndex.current=Math.floor(Math.random() * 4)+2;
        // setRandomOllNumber(Math.floor(Math.random() * 57));
        setRandomOllIndex(Math.floor(Math.random()*ollOptions.length))
        setRandomPllIndex(Math.floor(Math.random()*pllOptions.length))
        // setRandomOllIndex(0)
        // setRandomPllIndex(0)
        // setRandomPllNumber(Math.floor(Math.random() * 21))
        // console.log("AUFIndex4",randomOllNumber,randomPllNumber,pllIndexDict[randomPllNumber],AUFIndex.current)
        if(questionNumRef.current==20){
            //Store Answer
            handleBackClicked()
        }
    }
    
    

     const TestBackClick = () => {
        setButtonClicked(prev => !prev)
        setCaseClicked(true)
    }



    
    const ScrambleDetails = {
        id: "oll",
        title: "OLL",
        subTitle: "Full OLL",
        view: "plan",
        numCases: 57,
    }
    const ScrambleVisualizerDetails = {
        id: "oll",
        title: "OLL",
        subTitle: "Full OLL",
        view: "plan",
        stage: "cross",
        numCases: 57,
    }

    let scramble = "F L2 U2 L2 R2 B2 L2 U2 R2 F R2 F U L' F R2 B2 F2 R2 U' B D2 L"
    let oll
    let altOll
    if(ollOptions.length>0){
    oll = ollOptions[randomOllIndex]
    console.log("CheckOLLNum",oll)
    ollNumberRef.current=oll.ollNumber
    ollAlgNumberRef.current=oll.algNumber
    altOll = dbOllCaseSet?dbOllCaseSet?.[ollAlgNumberRef.current==0?1:0]:""
    console.log("OLLPLL",ollOptions,pllOptions)
    let j=0
    }

    let cubeSizeIntervals= [150,200,250]
    let cubeSizeBreakPoints= [600,1000,80000]

    let popupCubeSizeIntervals= [100,150,200]
    let popupCubeSizeBreakPoints= [600,1200,80000]

    const handleResize = useWindowWidthLogic(
        cubeSize,
        setCubeSize,
        null,
        null,
        null,
        false,
        cubeSizeIntervals,
        cubeSizeBreakPoints
    );

      useEffect(() => {
    handleResize()
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
    
  
  }, []);


  let CpLocIndexDict={
    "q":1,
    "w":5,
    "e":0,
    "a":2,
    "s":4,
    "d":3
  }
  
 

    // useWindowWidthLogic(popupCubeSize,setPopupCubeSize,null,null,null,false,popupCubeSizeIntervals,popupCubeSizeBreakPoints);

    console.log("Popupcubesize",popupCubeSize)
    return <> 

            {
                ollOptions.length==0 &&
                    <AlgDisplayPage   
                    selectedCase={"oll"}
                    setChosenAlg={setOllOptions} 
                />
            }
            {
                ollOptions.length>0 &&pllOptions==0 &&
                    <AlgDisplayPage   
                    selectedCase={"pll"}
                    setChosenAlg={setPllOptions} 
                />
            }
            
            {ollOptions.length>0 && pllOptions.length>0 &&<div className='TestContainersCont'>

                <div className='Timercontainer '>
                    <div className='TestButtonsCont row align-items-center d-flex alignItems:"center"'>
                        <div style={{ height: "50px", alignItems: "center" }} className='col p-0 d-flex'>
                            <button onClick={() => { handleBackClicked() }}
                                className={`${darkMode ? "btn-dark border-3 btn-back-dark" : "btn-secondary border-3 border-dark btn-back-light"} border border-2 btn `}
                                style={{
                                    ...BackButtonstyle,

                                    "--bs-border-style": "solid",
                                    "--bs-border-color": "white",
                                    "--bs-btn-hover-border-color": "red",
                                    "--bs-btn-focus-border-color": "red",
                                    "--bs-btn-active-border-color": "red",
                                }}
                            >
                                Back
                            </button>
                        </div>
                        {/* <div className='col p=0 d-flex justify-content-end'>
                            <button
                                className={`${darkMode ? "btn-dark border-3 btn-back-dark" : "btn-secondary border-3 border-dark btn-back-light"} border border-2 btn `}
                                style={{
                                    ...BackButtonstyle,

                                    "--bs-border-style": "solid",
                                    "--bs-border-color": "white",
                                    "--bs-btn-hover-border-color": "red",
                                    "--bs-btn-focus-border-color": "red",
                                    "--bs-btn-active-border-color": "red",

                                }}
                            >
                                Skip
                            </button>
                        </div> */}
                    </div>

<div className="TrainResultContGrid">
                   <div className="TrainContsGrid">
                        <div className="TrainCont">
                            <h3 className="OllText">Oll {ollNumberRef.current}-{ollAlgNumberRef.current}</h3>
                            <h3 className='AlgText'> {oll?oll.algs:""}</h3>

                        <Stopwatch setStopTime={setStopTime} StartTimer={startTimer} setStartTimer={setStartTimer} StopTimerKey={"Enter"} StopTimerCondition={["q","w","e","a","s","d"]} InputRef={cpPositionRef} inputValueRef={inputValueRef}   
                        onAnswerSubmit={(answer, time) => {
                            userAnswersRef.current = answer;
                            setStopTime(time);
                            setRecAnswered(true);
                        }}
                        resetTimer={resetTimer}></Stopwatch>

                    </div>
                                {//${darkMode ? "btn-dark border-3 btn-back-dark" : "btn-secondary border-3 border-dark btn-back-light"} border border-2 btn }}
}

                    <div 
                    // className={` ${showQuestion && recAnswered?"CubeTrainContGrid":"CubeTrainCont"}`}>
                    className={"CubeTrainContGrid"}>
                                                                         
                                                                
                                                                {
                                                                <h3 style={{visibility: recAnswered ? "visible" : "hidden" }} >Your Answer</h3>}
                                                                <div style={{ height: "100%" }} className="d-flex justify-content-center align-items-center">
                                                                {console.log("TestOLL",oll,showQuestion)}
                                                                {dbOllCaseSet && oll && <BarPersevationOverlay
                                                                    oll={!showQuestion ? {...oll, algs: ""} : oll}
                                                                    // pll={!showQuestion ? "" : pll}
                                                                    // pll={"R2 F R U R U' R' F' R U2 R' U2 R"}
                                                                    pll={!showQuestion?" ":null}
                                                                    pllNumber={pllNumberRef.current}
                                                                    pllAlgNumber={0}
                                                                    permIndex={userAnswersRef.current?CpLocIndexDict[userAnswersRef.current]:0}
                                                                    // permIndex={1}
                                                                    cpWanted={userAnswersRef.current?"SameOpp":""}
                                                                    // cpEasyWanted={false}
                                                                    // cpSameOppWanted={!cpSameOpp}
                                                                    barMovementWanted={false}
                                                                    barConnectHintNum={false}
                                                                    // setHintDisabled={setHintDisabled}
                                                                    cubeSize={cubeSize}
                                                                    setCubeSize={setCubeSize}
                                                                    cubeSizeFixed={true}
                                                                    view={"plan"}
                                                                    cubeSizeIntervals={cubeSizeIntervals}
                                                                    cubeSizeBreakPoints={cubeSizeBreakPoints}
                                                                    />
                                                                }
                                                                </div>
                                                                {<div></div>}
                                                             
                                                                {<div></div>}
                    
                                                                {<div style={{visibility: (showQuestion&&recAnswered) ? "visible" : "hidden",height: "100%" }} className="CubeTrainContMiddle">
                                                                    {/* <div style={{height:"2rem", width:"100%"}}></div> */}
                                                                    <div style={{height:"fit-content", width:"100%", display:"flex", justifyContent:"center",alignItems:"center"}}>
                                                                        <div onClick={() => { handleAlgCardShown(oll) }} className={`hintAfterTrainAnswerButton active`}>
                                                                                <FaIcon icon="question" style={{scale:"1.7"}} ></FaIcon>
                                                                        </div>
                                                                    </div>
                                                                </div>}
                                                                {<div></div>}
                                                             
                                                             
                                                                
                                                           
                                                                    { 
                                                                <h3 style={{visibility: recAnswered ? "visible" : "hidden" }}>Correct Answer</h3>}
                                                                <div style={{visibility: recAnswered ? "visible" : "hidden", height: "100%" }} className="d-flex justify-content-center align-items-center">
                                                               
                                                               {console.log("CorAnsw",AUFIndex.current,showQuestion,recAnswered,dbOllCaseSet,oll,pllNumberRef.current)}
                                                                {
                                                                    showQuestion && recAnswered && dbOllCaseSet && oll && <BarPersevationOverlay
                                                                    oll={oll}
                                                                    pllNumber={pllNumberRef.current}
                                                                    pllAlgNumber={0}
                                                                    permIndex={AUFIndex.current}
                                                                    // cpEasyWanted={false}
                                                                    // cpSameOppWanted={!cpSameOpp}
                                                                    barMovementWanted={false}
                                                                    cpWanted={"SameOpp"}
                                                                    cubeSize={cubeSize}
                                                                    setCubeSize={setCubeSize}
                                                                    cubeSizeFixed={false}
                                                                    view={"plan"}
                                                                    cubeSizeIntervals={cubeSizeIntervals}
                                                                    cubeSizeBreakPoints={cubeSizeBreakPoints}
                                                                    />
                                                                }
                                                                </div>
                                                               
                                                                {<div></div>}
                                                        </div>

                                                        
                                                                 <div className="TrainInputCont">
                                        <div>
                    
                                        </div>
                                         {showQuestion && !recAnswered && <div className="CpInputsGrid">
                        {
                            validInputs.map((input)=>{
                                return <button onClick={()=>{inputValueRef.current = input;
    console.log("Button clicked:", JSON.stringify(inputValueRef.current));}} className={`LabsPLLGroupButton ${darkMode ? "btn-dark border-3 btn-back-dark" : "btn-secondary border-3 border-dark btn-back-light"} border border-2 btn `}
                                   
                                   style={{
                                 
                                        ...ContinueButtonstyle,

                                        "--bs-border-style": "solid",
                                        "--bs-border-color": "white",
                                        "--bs-btn-hover-border-color": "red",
                                        "--bs-btn-focus-border-color": "red",
                                        "--bs-btn-active-border-color": "red",
                                    
                                                            }}
                                                            >
                                                                <div><span>{input}</span></div>
                                                            
                                                            </button>
                            })
                        }
                                                            </div>}
                                        <div>
                                            {/* {!recAnswered && <input type="text" wrap="soft"  rows="2" className="TrainInputRec" placeholder="Enter Bar Position: (F/S, L/A, R/D, B/W) "/>
                                                }      */}
                                                {console.log("Enter pressed ContinueButtonAutofocus",ContinueButtonAutofocusRef)}
                                            {
                                                recAnswered &&
                                                <div className="d-flex align-items-center justify-content-center">
                                                    
                                                    <button 
                                                    ref={ContinueButtonAutofocusRef}
                                                    onClick={handleContinueClicked}
                                                    onKeyDown={(e) => {
                                                        if (e.code === "Enter") {
                                                            handleContinueClicked();
                                                        }}}
                                                    className={`${darkMode ? "btn-dark border-3 btn-back-dark" : "btn-secondary border-3 border-dark btn-back-light"} border border-2 btn `}
                                                        style={{
                                                            ...ContinueButtonstyle,
                    
                                                            "--bs-border-style": "solid",
                                                            "--bs-border-color": "white",
                                                            "--bs-btn-hover-border-color": "red",
                                                            "--bs-btn-focus-border-color": "red",
                                                            "--bs-btn-active-border-color": "red",
                                                        }}>
                                                        <h3 className="ContinueRecTrainCont">Continue</h3>
                                                    </button>
                                                </div>
                                            } 
                                            {
                                                !showQuestion &&
                                                <div className="d-flex align-items-center justify-content-center">
                                                    
                                                    <button 
                                                    onClick={() => {setStartTimer(true); setShowQuestion(true); }}
                                                    className={`${darkMode ? "btn-dark border-3 btn-back-dark" : "btn-secondary border-3 border-dark btn-back-light"} border border-2 btn `}
                                                        style={{
                                                            ...ContinueButtonstyle,
                    
                                                            "--bs-border-style": "solid",
                                                            "--bs-border-color": "white",
                                                            "--bs-btn-hover-border-color": "red",
                                                            "--bs-btn-focus-border-color": "red",
                                                            "--bs-btn-active-border-color": "red",
                                                        }}>
                                                        <h3 className="ContinueRecTrainCont">Start</h3>
                                                    </button>
                                                </div>
                                            } 
                                            {
                                                <div style={{ visibility: (showQuestion && !recAnswered) ? "visible" : "hidden" }}className="d-flex align-items-center justify-content-center"> 
                                                    
                                                    <input style={{width:"300px",fontSize:"1rem"}} autoFocus ref={cpPositionRef} type="text" wrap="soft"  rows="2" className="TrainInputRec" placeholder="Enter CP: (WASD, Diag: Q, Full: E) "/> 
                                                </div>
                                            } 
                                        </div>
                                       
                                        {/* <div>
                                            <button onClick={() => { handleHintClicked() }}
                                                    disabled={hintDisabled}
                                                    className={`${darkMode ? "btn-dark border-3 btn-back-dark" : "btn-secondary border-3 border-dark btn-back-light"} border border-2 btn `}
                                                    style={{
                                                        ...HintButtonstyle,
                    
                                                        "--bs-border-style": "solid",
                                                        "--bs-border-color": "white",
                                                        "--bs-btn-hover-border-color": "red",
                                                        "--bs-btn-focus-border-color": "red",
                                                        "--bs-btn-active-border-color": "red",
                                                    }}
                                                >
                                                    Hint
                                                </button>
                                        </div> */}
                    
                                    </div>
    
                                        </div>
<div className="CubeTestCont">
    <div className="TestQuestionCont">
                <h3 style={{fontSize:"1rem"}}>Score</h3>
            <div>
                <h3 style={{fontSize:"1rem"}}>Average</h3>
            </div>     
            <div >
                <h3 style={{fontSize:"1.5rem"}}>{questionNumRef.current}/{TestAnswersRef.current.length}</h3>
            </div>
             <div className="TestScoreAndAverageCont">
                <div>
                    <h3 style={{fontSize:"1.5rem"}}>{(ComputeAvgArray(allScoreRef.current,questionNumRef.current)*10).toFixed(0)}%</h3>
                </div>
                <div>
                    <h3 style={{fontSize:"1.5rem"}}>{(Math.floor(ComputeAvgArray(allTimeRef.current,questionNumRef.current) / 10) / 100).toFixed(2)}s</h3>
                </div>
            </div>           
    </div>
<div className="CubeTestContGrid">


    {[...TestAnswersRef.current].reverse().map((answer,i)=>{
        //Score, Time, Situation, Oll, OllAlgNumber, Pll, PllAlgNumber,BackgroundColor
        return  <> {answer[0]!=null &&
        <div className={"SmallCubeCont"}>
        <div className="TestCaseCubeCont">
            <BarPersevationOverlay
                // oll={{...oll, algs: answer[3]}}
                // pll={!showQuestion ? "" : pll}
                // pll={answer[4]}
                ollNumber={answer[3]}
                ollAlgNumber={answer[4]}
                pllNumber={answer[5]}
                pllAlgNumber={answer[6]}
                permIndex={AUFIndex.current}
                cpWanted={""}
                // cpEasyWanted={false}
                // cpSameOppWanted={!cpSameOpp}
                barMovementWanted={false}
                barConnectHintNum={false}
                // setHintDisabled={setHintDisabled}
                cubeSize={70}
                setCubeSize={setCubeSize}
                cubeSizeFixed={false}
                view={"plan"}
                cubeSizeIntervals={cubeSizeIntervals}
                cubeSizeBreakPoints={cubeSizeBreakPoints}
                />

        </div>
        <div style={{backgroundColor:`${answer[7]}`}} className={"TestCasePLL"}>
            <h3>{pllIndexDict[answer[5]]}</h3>
        </div>
        <div className={"TestCaseTime"}>
            <h3>{(Math.floor(answer[1] / 10) / 100).toFixed(2)} s</h3>
        </div>

    </div>}
    </>

    })}

</div>
</div>

    </div>
                                            
                                   
                </div>
                
            </div>}

              {/* {showPopUpCard.length > 0 && <ShowCpFullHint alg={showPopUpCard[0]} pll={""} cpWanted={"cpEasy"}
                            barMovementWanted={false} cubeSizeFixed={false} cubeSize={popupCubeSize} setCubeSize={setCubeSize} onClose={() => setShowPopUpCard([])} algCasesSet={algCasesSet} />} */}
                 {showPopUpCard.length > 0 && <ShowPllFullHint oll={showPopUpCard[0]} AUFIndex={AUFIndex.current} pll={""} altOll={altOll} cpWanted={"SameOpp"}
                            barMovementWanted={false} cubeSizeFixed={false} cubeSize={popupCubeSize} setCubeSize={setPopupCubeSize} onClose={() => setShowPopUpCard([])} algCasesSet={algCasesSet} />}

 </>
}
