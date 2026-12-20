
import React, { useContext, useState, useEffect } from "react"; // removed 'use'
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

// Bootstrap CSS fir-st
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { FaIcon } from '../../assets/fontAwesome.js';

// Your custom CSS after Bootstrap
import '../../styling/App.css';
import '../../styling/index.css';

import { useLiveQuery } from "dexie-react-hooks";
import { db } from '../../data/NewGeneratedData/db.js';

// import { useOll } from "../../context/OllContext.jsx";

// import {sortOlls} from "../../context/OllContext.jsx"

// import { usePll } from "../../context/PllContext.jsx";
// import {sortPlls} from "../../context/PllContext.jsx"

import { useAlgs } from "../../context/AlgContext.jsx";

import { ThemeContext } from '../../context/DarkThemeContext.jsx';
import ShowAlgCard from "../TrainSelectPage/cardPopUp.jsx";

import { useNavigate } from "react-router-dom";
import useWindowDimensions from "../../hooks/useWindowDimensions.jsx";

export default function AlgDisplayPage(
//     {selectedCaseSet,
//   setSelectedCaseSet,
//   openGroups,
//   setOpenGroups,
//   selectedAlg,
//   setSelectedAlg,
//   algGroups,
//   setAlgGroups,
//   algCasesSet,
//   setAlgCasesSet,
//   caseClicked,
//   setCaseClicked}
    {selectedCase,
    setChosenAlg
    }
)
  {

    const caseSets = {
        oll: ollCaseSet,
        pll: pllCaseSet,
        f2l: f2lCaseSet
    };
    const { darkMode } = useContext(ThemeContext)
    //const [caseClicked, setCaseClicked] = useState(false)
    const [buttonClicked, setButtonClicked] = useState(false)
    const [cpClicked, setCpClicked] = useState(false)
    const [barClicked, setBarClicked] = useState(false)
    const [selectedCaseSet, setSelectedCaseSet] = useState(null)
    const [openGroups, setOpenGroups] = useState({});
    const [caseClicked, setCaseClicked] = useState(true)
    const [selectedAlg, setSelectedAlg] = useState([])
    const [algCasesSet, setAlgCasesSet] = useState(caseSets[selectedCase]);
    const [algGroups, setAlgGroups] = useState([]);
    const [showPopUpCard, setShowPopUpCard] = useState([])
    //const [caseItem, setCaseItem] = useState()
    const navigate = useNavigate();
    
    const buttonStyle = {
        width: "85%",
        height: "15vh",
        minHeight: "100px",
        color: darkMode ? "#ffffffff" : "#000000ff", // dark text for light grey, white text for dark




    };

    console.log("Inputs",selectedCaseSet,openGroups,selectedAlg,algGroups,algCasesSet)
    const BackButtonstyle = {
        width: "75px",
        height: "40px",
        alignItems: "center",
        fontWeight: "bold",
        borderWidth: "2px",

    }


    const tableCellDark = {
        backgroundColor: "#ffffff"
    }

    const tableCellLight = {
        backgroundColor: "#000000"

    }

    // const dbOllCaseSet = useLiveQuery(()=>{
        
    //       return db.olls.where("algNumber").equals(0).toArray().then(arr => arr.sort(sortOlls));;
    //     },[]
    //   ) ?? [];
    
    //   const dbPllCaseSet = useLiveQuery(()=>{
        
    //       return db.plls.where("algNumber").equals(0).toArray().then(arr => arr.sort(sortPlls));;
    //     },[]
    //   ) ?? [];;
    
    //   const { allOlls, getOllsByGroup, addOllAlg, createOllEmptySlot, swapOllsAlgnumber } = useOll();
    //   const { allPlls, getPllsByGroup, addPllAlg, createPllEmptySlot, swapPllsAlgnumber } = usePll();
      
    const {
        data,
        getAlgsByGroup,
        addAlg,
        createEmptySlot,
        swapAlgNumbers
    } = useAlgs();

    let type = selectedCase
    if(type.includes("pll")){
        type="pll"
    }
    else if(type.includes("f2l")){
        type="f2l"
    }
    else{
        type="oll"

    }

    const cases = {
        oll: data.oll.all,
        pll: data.pll.all,
        f2l: data.f2l.all,
    }[type] ?? algCasesSet?.cases ?? [];
    // console.log("UseCont",selectedCaseSet,algCasesSet.details.id)

    // if(algCasesSet.details.id!="pll" && type=="pll"){
    //     console.log("UseCont2",algCasesSet.cases)
    // }

    useEffect(() => {
    if (!algCasesSet?.cases) return;

    setAlgGroups([
        ...new Set(algCasesSet.cases.map(alg => alg.group))
    ]);
}, [algCasesSet]);

    let maincases= cases.filter(alg => (alg.algNumber === 0))
    let altcases= cases.filter(alg => (alg.algNumber === 1))


    console.log("CasesType",altcases,selectedCase,type,pllCaseSet,algCasesSet,cases)

//    const [selectedCaseSet, setSelectedCaseSet] = useState(null)

    let AllCases = [cpllCaseSet, eollCaseSet, epllCaseSet, f2lCaseSet, ocllCaseSet, ollCaseSet, pllCaseSet]

    let dCrossShown = true

    const { xs } = useWindowDimensions();
    const cubeImageSize = xs ? "100" : "120";



    //const [AlgCasesSet, setAlgCasesSet] = useState(null);
   // const [AlgGroups, setAlgGroups] = useState([]);

   console.log("SelAlg",selectedAlg,algGroups,algCasesSet)

   

    const toggleSelectedAlg = (alg => {

        

        if (!(selectedAlg.includes(alg))) {
            setSelectedAlg((prev) => [...prev, alg])
        }
        else {
            setSelectedAlg((prev) => [...prev].filter(item => item !== alg))
        }

    })

    const CheckGroupSelected = (group,casestype) => {

        let ChosenGroupAlgs = []
        let usedcases
        if(casestype=="Main"){
            usedcases=maincases
        }
        else if(casestype=="Alt"){
            usedcases=altcases
        }
        else{
            usedcases=cases
        }
        usedcases.forEach((alg)=>{
            if(alg.group ==group){
                ChosenGroupAlgs.push(alg)
            }
        })
        console.log("CheckGroup",ChosenGroupAlgs,selectedAlg)
        let GroupAlgsInSelected
       if(selectedCase!="oll"){ 
        GroupAlgsInSelected = ChosenGroupAlgs.every((alg) => (selectedAlg.includes(alg)||alg.algNumber==1))}
        else{
            GroupAlgsInSelected = ChosenGroupAlgs.every((alg) => (selectedAlg.includes(alg)))
        }
//         console.log("CheckGroup2",
//   ChosenGroupAlgs.map(alg => ({
//     id: alg.id,
//     algNumber: alg.algNumber,
//     isSelected: selectedAlg.includes(alg),
//     passes: selectedAlg.includes(alg) || alg.algNumber == 1
//   }))
        return GroupAlgsInSelected
    }

    const toggleSelectedAlgGroup = ((group,casestype) => {


        let ChosenGroupAlgs = []

        let usedcases
        if(casestype=="Main"){
            usedcases=maincases
        }
        else if(casestype=="Alt"){
            usedcases=altcases
        }
        else{
            usedcases=cases
        }
        usedcases.forEach((alg)=>{
            if(alg.group== group){
                ChosenGroupAlgs.push(alg)
            }
        })
        const GroupAlgsInSelected = ChosenGroupAlgs.every((alg) => selectedAlg.includes(alg))
        if (GroupAlgsInSelected) {
            setSelectedAlg((prev) => prev.filter((item) => !ChosenGroupAlgs.includes(item)))
        }
        else {

            let AlgsToAdd = ChosenGroupAlgs.filter((item) => !selectedAlg.includes(item))


            setSelectedAlg((prev) => [...prev, ...AlgsToAdd])
        }
    })


    const toggleGroup = (group) => {
        setOpenGroups((prev) => {

            console.log("SetOpen",openGroups,prev)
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
        return cases.every(alg => selectedAlg.includes(alg))
    }
    const AreAllMainAlgsChecked = () => {
        if (!algCasesSet) return false;
        return maincases.every(alg => selectedAlg.includes(alg))
    }
    const AreAllAltAlgsChecked = () => {
        if (!algCasesSet) return false;
        return altcases.every(alg => selectedAlg.includes(alg))
    }


    const CheckAllAlgs = () => {
    if (AreAllAlgsChecked()) {
        setSelectedAlg([]);
    } else {
        setSelectedAlg([...cases]);
    }
};

    const CheckAllMainAlgs = () => {
    if (AreAllMainAlgsChecked()) {
        setSelectedAlg(prev =>
            prev.filter(alg => !maincases.includes(alg))
        );
    } else {
        setSelectedAlg(prev => [
            ...prev,
            ...maincases.filter(alg => !prev.includes(alg))
        ]);
    }
};

const CheckAllAltAlgs = () => {
    if (AreAllAltAlgsChecked()) {
        setSelectedAlg(prev =>
            prev.filter(alg => !altcases.includes(alg))
        );
    } else {
        setSelectedAlg(prev => [
            ...prev,
            ...altcases.filter(alg => !prev.includes(alg))
        ]);
    }
};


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

        setShowPopUpCard([alg])
    }

    // useEffect(()=> {
    //     if(caseItem){
    //         if(caseItem.details.id="oll"){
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
    //     if(caseItem.details.id="oll"){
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
        // setButtonClicked(prev => !prev)
        setChosenAlg(selectedAlg)

    }

    const handleBackClicked = ()=>{
        console.log("BackClicked")
        setCaseClicked(false); 
        navigate("/train")

        // setButtonClicked(false)
    }

    useEffect(()=>{
        
        let newCaseItem ={
            cases:cases,
            details:type
        }
        // if(algCasesSet.details.id=="oll"){
        //     newCaseItem={
        //         dbOllCaseSet:dbOllCaseSet,
        //         details: {
        //             id: "oll"
        //         }
        //     };
        // }
        // else if(algCasesSet.details.id=="pll"){
        //     newCaseItem={
        //         dbPllCaseSet:dbPllCaseSet,
        //         details: {
        //             id: "pll"
        //         }
        //     };
        // }
        //     else {
        //     newCaseItem = algCasesSet;
        // }
        // console.log("Case2",dbOllCaseSet,algCasesSet)
        setSelectedCaseSet(newCaseItem)
        
    },[cases])


    console.log("SelectedCaseSet2",algGroups,selectedCaseSet)

    return <>
        {/* {console.log("Case3",selectedCaseSet,caseClicked,dbOllCaseSet,dbOllCaseSet==true)} */}
            <div style={{ height: "50px", alignItems: "center" }} className='col p-0 justify-content-start d-flex'>
            <button
                onClick={() => { handleBackClicked()}}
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
        {selectedCaseSet&& caseClicked && <div className='container-fluid '>
                    <div className='row align-items-center'>
                        <div className='col justify-content-end d-flex p-0'>
                            {/* <button className={`${darkMode ? "dark-learn-btn" : "light-learn-btn"} m-1 btn btn-info `} disabled={DissableLearnBtn()} type='button'>
                                Learn
                            </button> */}

                            <button onClick={() => TestButtonClick()} className='m-1 btn btn-success test-btn' disabled={DissableTestBtn()} type='button'>
                                Continue
                            </button>

                        </div>

                    </div>

                    <table className="text-center table table-sm" style={{minWidth:"470px", tableLayout:"fixed", "--bs-table-color-state": darkMode ? "#ffffffff" : "#000000ff", "--bs-table-bg": "transparent" }} role="table">
                        <thead className='trainTableHeader'>
                            <tr style={{ width:"80px", height: "80px" }} role="row" >
                                <th className='align-middle' role="columnheader">
                                    <div>
                                        Group
                                    </div>
                                </th>
                                <th className='align-middle' role="columnheader">
                                    <div>
                                        Case
                                    </div>
                                </th>
                                <th style={{minWidth:"100px"}} className='d-none d-md-table-cell align-middle' role="columnheader">
                                    <div>
                                        Name
                                    </div>
                                </th>
                                <th className=' d-sm-table-cell align-middle' role="columnheader">
                                    <div>
                                        Time
                                    </div>
                                </th>
                                <th className='align-middle' role="columnheader">
                                    <div>
                                        Tps
                                    </div>
                                </th>
                                <th className='align-middle' role="columnheader">
                                    <div>
                                        Num Solves
                                    </div>
                                </th>
                                {selectedCaseSet.details=="oll" &&
                                    <th className='align-middle' role="columnheader">
                                    <div>
                                        Order
                                    </div>
                                </th>
                                }
                                <th style={{ textAlign: "center", verticalAlign: "middle" }}>
                                    <div style={{gridTemplateColumns: algCasesSet.details.id === "oll"? "1fr 1fr 1fr": "1fr"}} className="SelectIfAltOllCont">
                                    {algCasesSet.details.id=="oll"&&<h3 style={{fontSize:"1rem"}}>Main</h3>}
                                    {algCasesSet.details.id=="oll" &&<h3 style={{fontSize:"1rem"}}>Alt</h3>}
                                    {algCasesSet.details.id=="oll"&&<h3 style={{fontSize:"1rem"}}>All</h3>}
                                    
                                    {algCasesSet.details.id=="oll"&&<div><input style={{ margin: "10px", width: "20px", height: "20px", verticalAlign: "middle" }} type="checkbox" checked={AreAllMainAlgsChecked()} onChange={CheckAllMainAlgs}>
                                    </input></div>}
                                    {algCasesSet.details.id=="oll"&& <div><input style={{ margin: "10px", width: "20px", height: "20px", verticalAlign: "middle" }} type="checkbox" checked={AreAllAltAlgsChecked()} onChange={CheckAllAltAlgs}>
                                    </input></div>}
                                    <div><input style={{ margin: "10px", width: "20px", height: "20px", verticalAlign: "middle" }} type="checkbox" checked={AreAllAlgsChecked()} onChange={CheckAllAlgs}>
                                    </input></div>
                                    </div>
                                </th>
                            </tr>
                        </thead>
                        <tbody style={{ borderTop: "4px solid #343a40" }} >


                            {algGroups.map(group => {
                                const FirstGroupCase = algCasesSet.cases.find(alg => (
                                    alg.group == group
                                ))


                                {console.log("HAlgGroup",algCasesSet.cases,algGroups)}
                                return (
                                    <>

                                        <tr className={`CasesGroupTableRow ${darkMode ? "darkGroupRow" : "lightGroupRow"} trainTableRow`} role="row" >
                                            <td onClick={(() => toggleGroup(group))} className='align-middle' role="columnheader">
                                                {group}
                                                {!openGroups[group] ? <FaChevronRight style={{ marginLeft: '8px' }} /> : <FaChevronDown style={{ marginLeft: '8px' }} />}
                                            </td>
                                            <td>
                                                {FirstGroupCase && (
                                                    <div>
                                                        <CaseImage
                                                            size={80}
                                                            alg={FirstGroupCase.algs[0]}
                                                            caseSetDetails={algCasesSet.details}
                                                        ></CaseImage>
                                                    </div>
                                                )}

                                            </td>
                                            <td className='d-none d-md-table-cell align-middle' role="columnheader">
                                                
                                            </td>
                                            <td className=' d-sm-table-cell align-middle' role="columnheader">
                                                Hey
                                            </td>
                                            <td className=' d-sm-table-cell align-middle' role="columnheader">
                                                Hey
                                            </td>
                                            <td className=' d-sm-table-cell align-middle' role="columnheader">
                                                Item9
                                            </td>
                                            {selectedCaseSet.details=="oll" &&
                                            <td className=' d-sm-table-cell align-middle' role="columnheader">
                                                
                                            </td>
                                            }
                                            
                                            <td style={{ textAlign: "center", verticalAlign: "middle" }}>
                                                <div style={{gridTemplateColumns: algCasesSet.details.id === "oll"? "1fr 1fr 1fr": "1fr "}} className="SelectIfAltOllCont">
                                                {algCasesSet.details.id=="oll"&&<div><input style={{ margin: "10px", width: "20px", height: "20px", verticalAlign: "middle" }} type="checkbox" checked={CheckGroupSelected(group,"Main")} onChange={() => toggleSelectedAlgGroup(group,"Main")}>
                                                </input></div>}
                                                {algCasesSet.details.id=="oll"&& <div><input style={{ margin: "10px", width: "20px", height: "20px", verticalAlign: "middle" }} type="checkbox" checked={CheckGroupSelected(group,"Alt")} onChange={() => toggleSelectedAlgGroup(group,"Alt")}>
                                                </input></div>}
                                                <div><input style={{ margin: "10px", width: "20px", height: "20px", verticalAlign: "middle" }} type="checkbox" checked={CheckGroupSelected(group)} onChange={() => toggleSelectedAlgGroup(group)}>
                                                </input></div>
                                                </div>
                                    
                                                {/* <input
                                                    type="checkbox"
                                                    checked={CheckGroupSelected(group)}
                                                    onChange={() => toggleSelectedAlgGroup(group)}
                                                    style={{ margin: "10px", width: "20px", height: "20px" }}
                                                /> */}
                                            </td>


                                        </tr>
                                       
                                       {console.log("HCases",algCasesSet.details.id,cases)}
                                        {cases.map(alg => {
                                            
                                            return (


                                                alg.group == group  && openGroups[group] && (algCasesSet.details.id=="oll"||alg.algNumber==0)&& alg.algs[0]!=""&&
                                                <>

                                                    <tr className={`${darkMode ? "darkRow" : "lightRow"} CasesAlgTableRow ${dCrossShown ? "" : "d-none"}`} role="row" >
                                                        <td onClick={() => { handleAlgCardShown(alg) }}>

                                                        </td>
                                                        <td onClick={() => { handleAlgCardShown(alg) }} className='align-middle' role="columnheader">
                                                            <div>
                                                                <CaseImage
                                                                    size={80}
                                                                    // alg={alg instanceof Array?alg.algs[0]:alg.algs}
                                                                    alg={selectedCaseSet.details=="f2l"?f2lCaseSet.cases[alg.f2lNumber].algs[0]:alg instanceof Array?alg.algs[0]:alg.algs}
                    
                                                                    caseSetDetails={algCasesSet.details}
                                                                ></CaseImage>
                                                            </div>
                                                        </td>
                                                        <td onClick={() => { handleAlgCardShown(alg) }} className='d-none d-md-table-cell align-middle' role="columnheader">
                                                            <div>
                                                                {alg.name}{algCasesSet.details.id=="oll"?`-${alg.algNumber}`:""}
                                                            </div>
                                                        </td>
                                                        <td onClick={() => { handleAlgCardShown(alg) }} className=' d-sm-table-cell align-middle' role="columnheader">
                                                            <div>
                                                                Item2
                                                            </div>
                                                        </td>
                                                        <td onClick={() => { handleAlgCardShown(alg) }} className=' d-sm-table-cell align-middle' role="columnheader">
                                                            <div>
                                                                Item3
                                                            </div>
                                                        </td>
                                                        <td onClick={() => { handleAlgCardShown(alg) }} className=' d-sm-table-cell align-middle' role="columnheader">
                                                            <div>
                                                                Item5
                                                            </div>
                                                        </td>
                                                        {selectedCaseSet.details=="oll" &&
                                                        
                                                        <td onClick={() => { handleAlgCardShown(alg) }} className=' d-sm-table-cell align-middle' role="columnheader">
                                                            <div>
                                                                {alg.order}
                                                            </div>
                                                        
                                                        </td>}
                                                        <td>
                                                            <input style={{ margin: "20px", width: "20px", height: "30px" }} className="align-middle" type="checkbox" checked={selectedAlg.includes(alg)} onChange={() => { toggleSelectedAlg(alg) }}>
                                                            </input>
                                                        </td>


                                                    </tr>
                                                </>
                                            )
                                        })}

                                    </>
                                )
                            }
                            )}


                        </tbody>
                    </table>
                    {showPopUpCard.length > 0 && <ShowAlgCard alg={showPopUpCard[0]} algtype={type} onClose={() => setShowPopUpCard([])} algCasesSet={algCasesSet} />}

                </div>}
    </>
}
