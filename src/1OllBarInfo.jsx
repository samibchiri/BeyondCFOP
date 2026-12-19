//import arrowOllSet from "./data/arrowOllSet.js";

import arrowOllSet from "./data/arrowOllSet copy.js"
import { ThemeContext } from './context/DarkThemeContext.jsx';
import {useOll} from "./context/OllContext.jsx"
import {usePll} from "./context/PllContext.jsx";
import { useAlgs } from "./context/AlgContext.jsx";
import React, { useMemo, useContext,useRef, useEffect, useState, useLayoutEffect } from "react";
import './styling/index.css'
import { FaIcon } from './assets/fontAwesome.js';
import CaseImage from "./components/Oll/cubing/cubeImage.jsx";
import ollCaseSet from "./data/ollCaseSet.js";
import OllCaseFilter from "./components/Oll/OllCaseFilter.jsx";
import OllGroupSelector from "./components/Oll/OllGroupSelect.jsx";
import { TbRuler } from "react-icons/tb";
import { range } from "lodash";
import { SiTrueup } from "react-icons/si";
import { db } from "./data/NewGeneratedData/db.js";
import {ChangeOllCont} from "./pages/BarPersevationPage/changeAlg.jsx"
import {ArrowDataGenerator} from "./dataGeneration/ArrowDataGenerator.jsx"

import {useWindowWidthLogic,GetCentersPosition,addInformationToColorIndexList,getCubeColors,
  sortPointsList,sortCenterLeftRight,isPositionLeft,Connect2Points,
  CalculatePointsDistance, convert2CentersToCoordinates, Connect2Centers,getCirclePath,ArrowBarMovement} from "./pages/BarPersevationPage/BarPersevationLogic.jsx"
import arrowsInfoGen from "./1OllArrowCpInfo"

export function BarPersevationOverlay({oll,pll,ollNumber,ollAlgNumber,pllNumber,pllAlgNumber,permIndex,cpWanted,barMovementWanted,barConnectHintNum,setHintDisabled,cubeSize,setCubeSize,cubeSizeFixed, labsPageTrue,view,cubeSizeIntervals,cubeSizeBreakPoints}){
  
  if(pll===""){
    pll=" "
  }
  console.log("BarPersInfo2",oll,pll,ollNumber,ollAlgNumber,pllNumber,pllAlgNumber,permIndex,barMovementWanted,cubeSize,setCubeSize,cubeSizeFixed, labsPageTrue,view)
 


  const [resolvedOll, setResolvedOll] = useState(oll ?? null);
  const [resolvedPll, setResolvedPll] = useState(pll ?? null);
  const pllWithAUF = useRef(null)

  const { getSpecificOll ,allOlls, getOllsByGroup, addOllAlg, createOllEmptySlot, swapOllsAlgnumber } = useOll();
  // const {getSpecificPll} = usePll()
  const { data,getSpecificAlg } = useAlgs();


  let copyBarConnectHintNum=barConnectHintNum
  if(barConnectHintNum==null &&barConnectHintNum!=0){
    copyBarConnectHintNum=null
  }
  

  useEffect(() => {
    setResolvedOll(oll ?? null);
}, [oll]);
useEffect(() => {
    setResolvedPll(pll ?? null);
}, [pll]);

useEffect(() => {
    let cancelled = false;

    async function fetchCases() {
        if (!oll && ollNumber != null && ollAlgNumber != null) {
            const result = await getSpecificAlg("oll", ollNumber, ollAlgNumber);
            if (!cancelled) setResolvedOll(result ?? null);
        }

        if (!pll && pllNumber != null && pllAlgNumber != null) {
          console.log("ResolvePll",)
            const result = await getSpecificAlg("pll", pllNumber, pllAlgNumber);
            if (!cancelled) setResolvedPll(result?.algs ?? "");
            
        }
    }

    fetchCases();

    return () => {
        cancelled = true;
    };
}, [oll, pll, ollNumber, ollAlgNumber, pllNumber, pllAlgNumber,getSpecificAlg]);

  console.log("BarPersInfo",resolvedOll,resolvedPll,permIndex,barMovementWanted,cubeSize,setCubeSize,cubeSizeFixed, labsPageTrue,view)
 
  let T_Perm="R U R' U' R' F R2 U' R' U' R U R' F'"
  let PermTable=[0,5,1,2,3,4]
  let resolvedPllPreAUF=["","","","U2","U","U'"]
  // let resolvedPllPreAUF=["","","","","",""]

  if(resolvedPll){
    console.log()
    pllWithAUF.current=resolvedPllPreAUF[permIndex]+resolvedPll
  }
 //   let resolvedPllPreAUF=["","","U2"   ,"U","U'",""]
  // resolvedPll=resolvedPllPreAUF[permIndex]+resolvedPll
  const [strokeWidth, setStrokeWidth] = useState(1.5);
  const [lineWidth, setLineWidth] = useState(cubeSize/35);
  const [refsReady, setRefsReady] = useState(false);

  // console.log("CubeSize",cubeSize)
  //const [cubeSize, setCubeSize] = useState(200);
  const altoverlayRefs = useRef([]);
  const rerenderRef = useRef(0);

  const barConnectHintIndicesRef = useRef([]);

  useEffect(()=>{
      barConnectHintIndicesRef.current=[]
  },[barConnectHintNum])

  console.log("NonEmptyInfoo",barConnectHintIndicesRef.current)

  const [changedAlgArray,setChangedAlgArray]=useState(["","",false])
 
  const [pathCalculated,setPathCalculated]= useState(false)
  const [overlayPaths, setOverlayPaths] = useState([]); // <-- new: store [path,color] per ref
  
  const [barColorsFiltered,setBarColorsFiltered]=useState([])


const noMovementCenterRef = useRef(
  Array.from({ length: 25 }, () => [false, false])  // 25 separate [false, false] arrays
);

if(!cubeSizeFixed){
  console.log("WindowLogic",cubeSizeFixed,cubeSizeIntervals)
  useWindowWidthLogic(cubeSize,setCubeSize,setStrokeWidth,setLineWidth,setRefsReady,false,cubeSizeIntervals,cubeSizeBreakPoints);
}

// useWindowWidthLogic(cubeSize,setCubeSize,setStrokeWidth,setLineWidth,setRefsReady,cubeSizeFixed);
// useWindowWidthLogic(
//   cubeSize,
//   setCubeSize,
//   setStrokeWidth,
//   setLineWidth,
//   setRefsReady,
//   cubeSizeFixed
// );

const Scale=13.1/0.15740740740740744/150*cubeSize

  const piecesMovementRef = useRef([]) // mirror for immediate reads

  
  let Y_Perm="F R U' R' U' R U R' F' R U R' U' R' F R F'"
  let F_Perm="R' U' F' R U R' U' R' F R2 U' R' U' R U R' U R"

  let CornerPermutations=["",T_Perm, "U2"+T_Perm   ,"U"+T_Perm,"U'"+T_Perm,Y_Perm]
  //let CornerPermutations=["","", "","","",""]
  // let PermTable=[0,5,1,2,3,4]

  let CpLocation=["Full","Diag","Left","Right","Front","Back"]
    const ScrambleVisualizerDetails={
        id: "oll",
        title: "OLL",
        subTitle: "Full OLL",
        view: view,
        stage:"cross",
        numCases: 57,
    }
    const {darkMode}= useContext(ThemeContext)
    

let Centers= GetCentersPosition(cubeSize)

function GetBarsIndices(OllIndex,PermIndex){
  
  //console.log("Rerenders",rerenderRef)
  rerenderRef.current+=1

  //let {newSquaresColors,newCombinedSquaresList}= getCubeColors(altoverlayRefs,OllIndex,PermIndex)
  let containerparent = altoverlayRefs.current;
  
    if (!containerparent) {
      console.warn('GetBarsIndices: no ref for index', PermIndex);
      return ["","red"]
    }
    let container= containerparent.querySelector("div")
    let ContainerSvg = container.querySelector('svg');
    ContainerSvg = containerparent.querySelector("svg");
    console.log("ContainerParent",containerparent.outerHTML);
  if (!ContainerSvg) {
    console.warn('GetBarsIndices: no svg inside container', container);
    return ["","red"]
  }
  let ContainerSvgSquaresInside= ContainerSvg.querySelectorAll("g")[1]
  let ContainerSvgSquaresInsideList= ContainerSvgSquaresInside.querySelectorAll("polygon")
  //console.log(containerSvgSquaresInsideList)
  let ContainerSvgSquaresOutside= ContainerSvg.querySelectorAll("g")[2]
  
  let ContainerSvgSquaresOutsideList= ContainerSvgSquaresOutside.querySelectorAll("polygon")
  //console.log(ContainerSvgSquaresOutsideList[0].getAttribute("points").split(" "))
  let combinedSquaresList=[...ContainerSvgSquaresInsideList,...ContainerSvgSquaresOutsideList]
  combinedSquaresList=[...combinedSquaresList,...[0,0,0,0]]
  let Remapping = [
      [0,6],[1,7],[2,8],[3,11],[4,12],
      [5,13],[6,16],[7,17],[8,18],[9,19],
      [10,14],[11,9],[12,21],[13,22],[14,23],
      [15,5],[16,10],[17,15],[18,3],[19,2],
      [20,1],[21,24],[22,20],[23,4],[24,0]
    ];
  let newCombinedSquaresList=Array.from( {length:25}, ()=> 0)
  //console.log(newCombinedSquaresList)
  combinedSquaresList.forEach((_,i)=>{
      newCombinedSquaresList[Remapping[i][1]]=combinedSquaresList[i]
  })
    let newSquaresColors= Array.from( {length:25}, ()=> 0)
  newCombinedSquaresList.forEach((_,i)=>{
    if (newCombinedSquaresList[i]!=0){
        newSquaresColors[i]=newCombinedSquaresList[i].getAttribute("fill")
    }
    else{
        newSquaresColors[i]=0
    }
        
  })

  //console.log(newSquaresColors)
  
  let colorIndexList=[[],[],[],[],[]]
  let colorList=["#00d800","orange","#1f51ff","red","yellow"]
  let contrastingcolorList=["rgba(13, 139, 13, 1)","rgba(255, 128, 1, 1)","rgba(0, 71, 204, 1)","rgba(207, 1, 1, 1)","yellow"]

  //Put information of each piece in colorIndexList
  //Every array in colorIndexList forms a side after doing OLL
  
  //each colorIndexList[i,j]= [currentIndex,futureIndex,color,Points]

  colorIndexList=addInformationToColorIndexList(resolvedOll.piecesMovement,newSquaresColors,newCombinedSquaresList,colorIndexList)

    console.log("HelpME",colorIndexList)
   colorIndexList.forEach(list=>{
      list.sort((a,b)=>(sortCenterLeftRight(a.currentIndex,newSquaresColors)-sortCenterLeftRight(b.currentIndex,newSquaresColors)))

      //Sort Points clockwise
      list=sortPointsList(list)
    } 
  )

  let ConnectingLines = Array.from({ length: 5 }, () =>(
    {
      ConnectedCenters:[[],[]],
      arrow:{
        arrowPath:"",
        arrowRotation:"",
        arrowRotationCoordX:"",
        arrowRotationCoordY:""
      },
      centerCircle:""
    })
  );
  let combinedColorList=Array.from({ length: 5 }, () => [])
  

  for(let i=0;i<4;i++){
      let distance
      let color
      let contrastingcolor
      let maxdistance=((Centers[6][0]-Centers[12][0])**2+(Centers[6][1]-Centers[12][1])**2)**(1/2)+1;
      
      //Bars can be connected if they are close to each other, 
      //or always if maxdistance is multiplied by a large number
      //Bars with hard to see pieces can be excluded with difficultCenters Array
      console.log("Pas2",resolvedOll.difficultCenters)
      maxdistance=maxdistance*10
      if(colorIndexList[i][0].color!=colorIndexList[i][1].color){
        distance=10000
      }
      else if(resolvedOll.difficultCenters.includes(colorIndexList[i][0].currentIndex)|| resolvedOll.difficultCenters.includes(colorIndexList[i][1].currentIndex)){
        distance=10000
      }
      else{
        color=colorIndexList[i][0].color
        //CombinedColorList contains the color and contrastcolor of each side, used for connecting centers and pointing arrows
        if(combinedColorList[i].length==0){
          let colorIndex=(colorList.findIndex(x=>x==color))
          combinedColorList[i].push(colorList[colorIndex],contrastingcolorList[colorIndex])
        }
        contrastingcolor=combinedColorList[i][1]

        //Connect2Centers returns [path,angle,centerx2,centery2,distance,circlePath1]
        if(barColorsFiltered.includes(color)){
          distance=10000
        }
        else{
          let {centerx,centery,centerx2,centery2}=convert2CentersToCoordinates(colorIndexList[i][0].currentIndex,colorIndexList[i][1].currentIndex,cubeSize)
          distance=CalculatePointsDistance(centerx,centery,centerx2,centery2)
        }
      }
      
      let circlePath=""
      let Center1Used=false
      let Center2Used=false
      let Center3Used=false

      if (distance<maxdistance){
      ConnectingLines[i]["ConnectedCenters"][0]=Connect2Centers(colorIndexList[i],0,cubeSize,lineWidth)
      Center1Used=true
      }

      
      if(colorIndexList[i][0].color!=colorIndexList[i][2].color){
        distance=10000
      }
      else if(resolvedOll.difficultCenters.includes(colorIndexList[i][0].currentIndex) ||resolvedOll.difficultCenters.includes(colorIndexList[i][2].currentIndex)){
        distance=10000
      }
      else{
        color=colorIndexList[i][0].color
        if(combinedColorList[i].length==0){
          let colorIndex=(colorList.findIndex(x=>x==color))
          combinedColorList[i].push(colorList[colorIndex],contrastingcolorList[colorIndex])
        }
        contrastingcolor=combinedColorList[i][1]

        let {centerx,centery,centerx2,centery2}=convert2CentersToCoordinates(colorIndexList[i][0].currentIndex,colorIndexList[i][2].currentIndex,cubeSize)
        distance=CalculatePointsDistance(centerx,centery,centerx2,centery2)
        
        if(barColorsFiltered.includes(color)){
          distance=10000
        }
      }
      if (distance<maxdistance){
      ConnectingLines[i]["ConnectedCenters"][1]=Connect2Centers(colorIndexList[i],1,cubeSize,lineWidth)
      if (Center1Used){
        circlePath=getCirclePath(colorIndexList[i][0].currentIndex,3/200*cubeSize,cubeSize)
      }
      Center2Used=true
      }

  if (!Center1Used && !Center2Used){
      if(colorIndexList[i][1].color!=colorIndexList[i][2].color){
        distance=10000
      }
      else if(resolvedOll.difficultCenters.includes(colorIndexList[i][1].currentIndex)||resolvedOll.difficultCenters.includes(colorIndexList[i][2].currentIndex)){
        distance=10000
      }
      else{
        color=colorIndexList[i][1].color
        if(combinedColorList[i].length==0){
          let colorIndex=(colorList.findIndex(x=>x==color))
          combinedColorList[i].push(colorList[colorIndex],contrastingcolorList[colorIndex])
        }
        contrastingcolor=combinedColorList[i][1]
        let {centerx,centery,centerx2,centery2}=convert2CentersToCoordinates(colorIndexList[i][1].currentIndex,colorIndexList[i][2].currentIndex,cubeSize)
        distance=CalculatePointsDistance(centerx,centery,centerx2,centery2)
        
        if(barColorsFiltered.includes(color)){
          distance=10000
        }
      }

      if (distance<maxdistance){
        
          ConnectingLines[i]["ConnectedCenters"][1]=Connect2Centers(colorIndexList[i],2,cubeSize,lineWidth)
          Center3Used=true
      }
    }

      ConnectingLines[i]["centerCircle"]=circlePath
      ConnectingLines[i]["arrow"]=ArrowBarMovement(colorIndexList[i],Center1Used,Center2Used,Center3Used,cubeSize,lineWidth)

      
      for(let j=0;j<3;j++){
        let currentIndex=colorIndexList[i][j].currentIndex
        let NewIndex=colorIndexList[i][j].futureIndex //j=0 is center, j=1/2 are left/right centers
         
        let distance=((Centers[currentIndex][0]-Centers[NewIndex][0])**2+(Centers[currentIndex][1]-Centers[NewIndex][1])**2)**(1/2)+1;
        let smalldistance=Math.abs(Centers[6][0]-Centers[12][0])*1.3 //1.3 so that cornerpieces that are close to each other are also included
        let xdifference=(Centers[currentIndex][0]-Centers[NewIndex][0])
        let ydifference=(Centers[currentIndex][1]-Centers[NewIndex][1])
        
      if(PermIndex==0){
      if(distance<smalldistance){ 
        if(xdifference>1){
          noMovementCenterRef.current[currentIndex][0]=-1
        }
        else if(xdifference<-1){
          noMovementCenterRef.current[currentIndex][0]=1
        }
        else{
          noMovementCenterRef.current[currentIndex][0]=0
        }
        if(ydifference>1){
          noMovementCenterRef.current[currentIndex][1]=1
        }
        else if(ydifference<-1){
          noMovementCenterRef.current[currentIndex][1]=-1
        }
        else{
          noMovementCenterRef.current[currentIndex][1]=0
        }
      }
      else{
        noMovementCenterRef.current[currentIndex][0]=false
        noMovementCenterRef.current[currentIndex][1]=false
      }
      }  
    }
  }

  let [pathList,color]= centerOutLineInfo(colorIndexList)

  //color=newSquaresColors[PermIndex]
  color="rgba(13, 139, 13, 1)"

  //FinalPath stores the outline of centers,grouped by color of resolvedPllskip, later color is hardcoded as white ("rgba(248, 246, 246, 1)")
  let finalPath=[[],[],[],[]]
  let noMovementCenterCircle=[[],[],[],[]]
  for (let i=0;i<4;i++){
    for (let j=0;j<3;j++){
      let currentIndex=colorIndexList[i][j].currentIndex
      let centerPoints=colorIndexList[i][j].Points
      let NewIndex=ConnectingLines[i]["arrow"][4+j]  //j=0 is center, j=1/2 are left/right centers
      if(noMovementCenterRef.current[currentIndex][0]!==false){
      finalPath[i]+=CalculateNewOutline(colorIndexList[i][j].Points,strokeWidth,currentIndex)
      finalPath[i]+=pathList[i][j]
      
      let changeX=noMovementCenterRef.current[currentIndex][0]
      let changeY=noMovementCenterRef.current[currentIndex][1]
      let circleX
      let circleY

      //[i][j][3] is array of point positions going from top left to top right to bottom right to bottom left
      if(changeX!==0 ||changeY!==0){
        if(changeX===0 &&changeY===1){
          circleX=centerPoints[0][0]/2+centerPoints[1][0]/2
          circleY=centerPoints[1][1]
        }
        if(changeX==1 &&changeY==1){
          circleX=centerPoints[1][0]
          circleY=centerPoints[1][1]
          
        }
        if(changeX==1 &&changeY==0){
          circleX=centerPoints[1][0]
          circleY=centerPoints[1][1]/2+centerPoints[2][1]/2
        }
        if(changeX==1 &&changeY==-1){
          
          circleX=centerPoints[2][0]
          circleY=centerPoints[2][1]

        }
        if(changeX==0 &&changeY==-1){
          circleX=centerPoints[2][0]/2+centerPoints[3][0]/2
          circleY=centerPoints[2][1]
        }
        if(changeX==-1 &&changeY==1){
          circleX=centerPoints[0][0]
          circleY=centerPoints[0][1]
        }
        if(changeX==-1 &&changeY==0){
          circleX=centerPoints[3][0]
          circleY=centerPoints[3][1]/2+centerPoints[0][1]/2
        }
        if(changeX==-1 &&changeY==-1){
          circleX=centerPoints[3][0]
          circleY=centerPoints[3][1]
        }
      }
      
      let StartingPointx=Centers[12][0]
      let StartingPointy=Centers[12][1]
      
      circleX=StartingPointx+circleX*Scale
      circleY=StartingPointy+circleY*Scale

      if(colorIndexList[i][j][0]%5>=1 &&colorIndexList[i][j][0]%5<=3){
        if(colorIndexList[i][j][0]>=5 &&colorIndexList[i][j][1]<=18){
          if(noMovementCenterRef.current[currentIndex][1]==1){
            circleY+=0.2/cubeSize*200
          }
          else if(noMovementCenterRef.current[currentIndex][1]==-1){
            circleY-=0/cubeSize*200
          }
          if(noMovementCenterRef.current[currentIndex][0]==1){
            circleX-=1/cubeSize*200
          }
          if(noMovementCenterRef.current[currentIndex]==-1){
            circleX-=1.2/cubeSize*200
          }
        }
      }

      if(noMovementCenterRef.current[currentIndex][0]===0 &&noMovementCenterRef.current[currentIndex][1]===0 ){
        circleX=Centers[colorIndexList[i][j].currentIndex][0]
        circleY=Centers[colorIndexList[i][j].currentIndex][1]
        }

        if(changeX!=0 &&changeY!=0){
          circleX-=1*changeX/200*cubeSize
          circleY+=1*changeY/200*cubeSize
        }
      
        let radius=2/200*cubeSize
      let smallCirclePath=drawSmallCircle(circleX,circleY,radius)
      noMovementCenterCircle[i]=(smallCirclePath)
    }
    }
  }

  let stringNoMovementCircle=""

  for (let i=0;i<noMovementCenterCircle.length;i++){
    stringNoMovementCircle+=noMovementCenterCircle[i]
  }

  let allInformationDict={
    centerOutLine:finalPath,
    connectingLines:[],
    arrow:[],
    centerCircle:[],
    noMovementCircle:noMovementCenterCircle,
    combinedColorList:combinedColorList,

  }
  for (let i=0;i<ConnectingLines.length;i++){
    allInformationDict["connectingLines"].push(ConnectingLines[i].ConnectedCenters)
    allInformationDict["arrow"].push(ConnectingLines[i].arrow)
    allInformationDict["centerCircle"].push(ConnectingLines[i].centerCircle)
  }

  return allInformationDict

}

function drawSmallCircle(x,y,radius){
  let circlePath=`M ${x+radius},${y} A ${radius},${radius} 0 1 1 ${x-radius},${y} A ${radius},${radius} 0 1 1 ${x+radius},${y} Z `
 
  return circlePath

}

//Calculate Outer Outline
function CalculateNewOutline(PointList,strokeWidth,index){

  //Alligns halfcenters with other centers (default was wider than normal)
  if(index%5==0||index%5==4){
    strokeWidth+=1
    
  }
   if(index%20<5){
    strokeWidth+=1
  }

  let Centers= GetCentersPosition(cubeSize)
  let StartingPointx=Centers[12][0]
  let StartingPointy=Centers[12][1]
  let newCoords=[]
  for(let i=0;i<4;i++){
    let [tempx,tempy]=PointList[i]
    tempx=StartingPointx+tempx*Scale
    tempy=StartingPointy+tempy*Scale
    newCoords[i]=[tempx,tempy]
  }
  
  let [x1,y1]=newCoords[0]
  let [x2,y2]=newCoords[1]
  let [x3,y3]=newCoords[2]
  let [x4,y4]=newCoords[3]

  let averagex=(x1+x2+x3+x4)/4
  let averagey=(y1+y2+y3+y4)/4

  let [slope1,c1]=CalculateSlope(x1,y1,x2,y2,strokeWidth,averagex,averagey)
  let [slope2,c2]=CalculateSlope(x2,y2,x3,y3,strokeWidth,averagex,averagey)
  let [slope3,c3]=CalculateSlope(x3,y3,x4,y4,strokeWidth,averagex,averagey)
  let [slope4,c4]=CalculateSlope(x4,y4,x1,y1,strokeWidth,averagex,averagey)

  newCoords[0]= CalculateNewCoordinates(c4,slope4,c1,slope1,x4,x1,strokeWidth,averagex)
  newCoords[1]= CalculateNewCoordinates(c1,slope1,c2,slope2,x1,x2,strokeWidth,averagex)
  newCoords[2]= CalculateNewCoordinates(c2,slope2,c3,slope3,x2,x3,strokeWidth,averagex)
  newCoords[3]= CalculateNewCoordinates(c3,slope3,c4,slope4,x3,x4,strokeWidth,averagex)

  let CentersOutlinePath=""
  let pointsPath=""
  for(let i=3;i>=0;i--){
    pointsPath+=" L "+ newCoords[i][0]+","+newCoords[i][1]+""
  }
  pointsPath+=" Z"
  CentersOutlinePath+=`M ${newCoords[3][0]},${newCoords[3][1]} ${pointsPath} `

  return CentersOutlinePath
}

function CalculateSlope(x1,y1,x2,y2,strokeWidth,averagex,averagey){

  //Solving y=ax+c going through (x1,y1) and (x2,y2)
  //Afterwards Move unit length * Strokwidth perpendicular to the slope, inwards
  let slope= (y2-y1)/(x2-x1)

  function normalizeVector(x, y) {
  const length = Math.sqrt(x*x + y*y);
  return [x / length, y / length];
}

  let newslope= -1/slope;
  let [x3,y3]=normalizeVector(1,newslope);

  if(x2==x1){
    x3=1
    y3=0
  }
  if(y1==y2){
    y3=1
    x3=0
  }

  x3=x3*strokeWidth
  y3=y3*strokeWidth

  let newx1= x1+x3
  let newy1= y1+y3

  if(Math.abs(newx1-averagex)>Math.abs(x1-averagex)){
    newx1= x1-x3
  }
  if(Math.abs(newy1-averagey)>Math.abs(y1-averagey)){
    newy1= y1-y3
  }

  newx1=parseFloat(newx1)
  newy1=parseFloat(newy1)
  slope=parseFloat(slope)

  let c=newy1-newx1*slope
  if(Math.abs(slope)=="Infnity"){
    c=0
  }
  return [slope,c]
}

function CalculateNewCoordinates(c1,slope1,c2,slope2,x1,x2,strokeWidth,averagex,outerCenterBoolean){

  let interceptx=(c2-c1)/(slope1-slope2)

  let tempStrokeWidth=1
  if(Math.abs(slope1)=="Infinity"){
    interceptx=x1+strokeWidth
    
    if(Math.abs(interceptx-averagex)>Math.abs(x1-averagex)){
      interceptx=x1-strokeWidth
    }
  }
  if(Math.abs(slope2)=="Infinity"){
    interceptx=x2+strokeWidth
    if(Math.abs(interceptx-averagex)>Math.abs(x1-averagex)){
      interceptx=x2-strokeWidth
    }
  }

  let y=interceptx*slope1+c1
  if(Math.abs(slope1)=="Infinity"){
    y=interceptx*slope2+c2
  }
  if(Math.abs(slope2)=="Infinity"){
    y=interceptx*slope1+c1
  }

  return [interceptx,y]
}

// const setOverlayRef = (el,index)=> {


//   altoverlayRefs.current = el;

//   console.log("ELOL",el,resolvedOll,refsReady)
//   if (el && resolvedOll){
//     if(!refsReady){
//       setRefsReady(true);
//     }
//   } 
// };

const setOverlayRef = (el,index)=> {

  altoverlayRefs.current = el;

  if (el && resolvedOll){
    if(!refsReady){
      setRefsReady(true);
    }
  } 
};

// compute overlayPaths after refs mount; run this AFTER refsReady becomes true
// useLayoutEffect(() => {
//   let paths
//   if (!refsReady) return;
//   try {
//     paths =  GetBarsIndices(0, 0) || ["", "none"];
        
//       } catch (err) {
//         console.error('GetBarsIndices error for idx',0 ,0, err)
//         return ["","none"];
//       }


//   setOverlayPaths(paths);
//   setPathCalculated(true);
// }, [refsReady,cubeSize]);
useEffect(() => {
  let paths
  if (!refsReady) return;
  try {
    console.log("PermIndex",permIndex)
    paths =  GetBarsIndices(0,permIndex) || ["", "none"];
        
      } catch (err) {
        console.error('GetBarsIndices error for idx',0 ,0, err)
        paths = ["","none"];
      }

  
  console.log("FinalPaths",paths)

 
  let NonEmptyInfo=[]

  function randomSelect(array, n) {
    let shuffled = [...array];

    for (let i = shuffled.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    return shuffled.slice(0, n);
}
if(copyBarConnectHintNum){

  for(let i=0;i<5;i++){
    console.log("ErrorLoc1",paths.connectingLines?.[i][0],paths.connectingLines?.[i][1].linePath)
    if(paths.connectingLines?.[i][0].linePath ||paths.connectingLines?.[i][1].linePath){
      NonEmptyInfo.push(i)
    }
  }

  console.log("NonEmptyInfo",NonEmptyInfo.length,barConnectHintIndicesRef.current,copyBarConnectHintNum)
  if(NonEmptyInfo.length*2<=copyBarConnectHintNum){
    if(setHintDisabled){
    setHintDisabled(true)
    } 
  }
  
  if(NonEmptyInfo.length>0 && copyBarConnectHintNum>0){
    if(NonEmptyInfo.length<=copyBarConnectHintNum){
      barConnectHintIndicesRef.current=[...NonEmptyInfo]
      console.log("ErrorLoc2",barConnectHintIndicesRef.current)
      copyBarConnectHintNum-=NonEmptyInfo.length
    }
    else{
      let randomSampledArray=[...randomSelect(NonEmptyInfo,copyBarConnectHintNum)]
      for(let k=0;k<randomSampledArray.length;k++){
          if(!barConnectHintIndicesRef.current.includes(randomSampledArray[k])&& barConnectHintIndicesRef.current.length<copyBarConnectHintNum){
            barConnectHintIndicesRef.current.push(randomSampledArray[k])
          }
      }
      console.log("ErrorLoc3",barConnectHintIndicesRef.current )
      copyBarConnectHintNum=0
    }

    
    let randomSampledArray=[...randomSelect(NonEmptyInfo,copyBarConnectHintNum)]
    console.log("ErrorLoc5",randomSampledArray,copyBarConnectHintNum)
    for(let k=0;k<randomSampledArray.length;k++){
        console.log("ErrorLoc5.1",barConnectHintIndicesRef.current,randomSampledArray[k]+5,barConnectHintIndicesRef.current.includes(randomSampledArray[k]+5),barConnectHintIndicesRef.current.length<copyBarConnectHintNum+NonEmptyInfo.length)
        if(!barConnectHintIndicesRef.current.includes(randomSampledArray[k]+5) && barConnectHintIndicesRef.current.length<copyBarConnectHintNum+NonEmptyInfo.length){
          barConnectHintIndicesRef.current.push(randomSampledArray[k]+5)
        }
    }
    
  }
}
  console.log("FinalPaths2",barConnectHintIndicesRef.current)

  setOverlayPaths(paths);
  setPathCalculated(true);
}, [refsReady,cubeSize,barConnectHintNum]);



//Calculate inner outline
function centerOutLineInfo(IndexList){
  
  let Centers= GetCentersPosition(cubeSize)
  let CenterIndex=12

  let Points=[[],[],[],[],[]]
  for (let j=0;j<4;j++){
    for (let i=0;i<IndexList[j].length;i++){
    Points[j].push([])
  }}

  let StartingPointx=Centers[12][0]
  let StartingPointy=Centers[12][1]

  for (let i=0;i<4;i++){ // Color
     for (let j=0;j<Points[i].length;j++){ //Center
    
    let TempPointsList=IndexList[i][j].Points
    let tempTempPointsList=[]
    for(let k=0;k<TempPointsList.length;k++){
      let xCoord=TempPointsList[k][0]
      let yCoord=TempPointsList[k][1]
      xCoord=StartingPointx+xCoord*Scale
      yCoord=StartingPointy+yCoord*Scale

      if(IndexList[i][j].currentIndex%5>=1 &&IndexList[i][j].currentIndex%5<=3){
        if(IndexList[i][j].currentIndex>=5 &&IndexList[i][j].currentIndex<=18){
          if(k==0){
            xCoord-=0.5
            yCoord-=0.5
          }
          if(k==1){
            xCoord+=0.5
            yCoord-=0.5
          }
          if(k==2){
            xCoord+=0.5
            yCoord+=0.5
          }
          if(k==3){
            xCoord-=0.5
            yCoord+=0.5
          }
       }
      }
      tempTempPointsList.push([xCoord,yCoord])
    }
    Points[i][j]=tempTempPointsList
    if(IndexList[i][j].currentIndex%20<5||IndexList[i][j].currentIndex%5==0||IndexList[i][j].currentIndex%5==4){

  let [x1,y1]=tempTempPointsList[0]
  let [x2,y2]=tempTempPointsList[1]
  let [x3,y3]=tempTempPointsList[2]
  let [x4,y4]=tempTempPointsList[3]

  let averagex=(x1+x2+x3+x4)/4
  let averagey=(y1+y2+y3+y4)/4

  let tempstrokewidth=0.6
  let [slope1,c1]=CalculateSlope(x1,y1,x2,y2,tempstrokewidth,averagex,averagey)
  let [slope2,c2]=CalculateSlope(x2,y2,x3,y3,tempstrokewidth,averagex,averagey)
  let [slope3,c3]=CalculateSlope(x3,y3,x4,y4,tempstrokewidth,averagex,averagey)
  let [slope4,c4]=CalculateSlope(x4,y4,x1,y1,tempstrokewidth,averagex,averagey)

  tempTempPointsList[0]= CalculateNewCoordinates(c4,slope4,c1,slope1,x4,x1,tempstrokewidth,averagex)
  tempTempPointsList[1]= CalculateNewCoordinates(c1,slope1,c2,slope2,x1,x2,tempstrokewidth,averagex)
  tempTempPointsList[2]= CalculateNewCoordinates(c2,slope2,c3,slope3,x2,x3,tempstrokewidth,averagex)
  tempTempPointsList[3]= CalculateNewCoordinates(c3,slope3,c4,slope4,x3,x4,tempstrokewidth,averagex)
  Points[i][j]=tempTempPointsList
    }
  }    
  }

  let color="none"
  let CentersOutlinePath=[[],[],[],[],[]]
  let pointsPath=""
  for (let i=0;i< CentersOutlinePath.length; i++){
     for(let j=0;j<4;j++){ //Not including yellow
    CentersOutlinePath[i].push([])
     }
  }
  for(let i=0;i<5;i++){
  for(let j=0;j<Points[i].length;j++){
    pointsPath=""
    for(let k=1;k<4;k++){
      pointsPath+=" L "+ Points[i][j][k][0]+","+Points[i][j][k][1]+""
      if(Points[i][j][k][0]==undefined||Points[i][j][k][0]==undefined){
      }
    }
    pointsPath+=" Z"
    CentersOutlinePath[i][j]+=`M ${Points[i][j][0][0]},${Points[i][j][0][1]} ${pointsPath} `
  }}
  

  return [CentersOutlinePath,color]

}

function excludeCenters(e,OllIndex,resolvedOll){
  if(e.key=="Enter"){
      e.preventDefault()
      verifyAndUpdateExcludeBarInput(e.target.value,OllIndex,resolvedOll)
  }
    
}

function verifyAndUpdateExcludeBarInput(inputString,OllIndex,resolvedOll){
  console.log("verifyAndUpdateExcludeBarInput",inputString)
  let testList=[]
  try{
    console.log("Pass",inputString)
    if(inputString.includes(",")){
      inputString=inputString.split(",")
      for(let i=0;i<inputString.length;i++){   
        if(inputString[i]!==""){
          let intInputString=parseInt(inputString[i])
          if (!isNaN(intInputString)){
            if(intInputString<0 || intInputString>=25){
              throw new Error(` number: ${inputString[i]}`)
            }
            else{
              testList.push(intInputString);
            }
          }
          else{
            throw new Error(`Invalid number: ${inputString[i]}`)
          }
        }
      }
    }
    else{
      if(inputString!==""){
        let intInputString=parseInt(inputString)
        if (!isNaN(intInputString)) {
          if(intInputString<0 || intInputString>=25){
              throw new Error(`Invalid number: ${inputString}`)
            }
            else{
              testList.push(intInputString);
            }
        }
        else{
          throw new Error(`Invalid number: ${inputString[i]}`)
        }
      }
      else{
        testList=[]
      }
    }
  }
  catch (error){
    console.error(error)
    document.getElementById(`barExcludeCenters-${OllIndex}`).value=resolvedOll.difficultCenters
    
  }

  const sortedOld = [...resolvedOll.difficultCenters].sort((a,b) => a-b);
  const sortedNew = [...testList].sort((a,b) => a-b);

  const isDifferent = sortedOld.length !== sortedNew.length || 
                      sortedOld.some((val, idx) => val !== sortedNew[idx]);

  if (isDifferent) {
    updateDifficultCenters(resolvedOll,testList)
    
  }
}

async function updateDifficultCenters(resolvedOll,newDifficultCenters){
  let ollToChange= await db.olls.get(resolvedOll.id)
  if(!ollToChange){
    return
  }
  await db.olls.update(resolvedOll.id, {difficultCenters:newDifficultCenters})
  const updatedCount = await db.olls.update(resolvedOll.id, { difficultCenters: newDifficultCenters });
const updatedOll = await db.olls.get(resolvedOll.id);
}

async function updateDifficultColors(resolvedOll,newDifficultColors){
  let ollToChange= await db.olls.get(resolvedOll.id)
  if(!ollToChange){
    return
  }
  await db.olls.update(resolvedOll.id, {difficultColors:newDifficultColors})
  const updatedCount = await db.olls.update(resolvedOll.id, { difficultColors: newDifficultColors });
const updatedOll = await db.olls.get(resolvedOll.id);
}

function correctAlgString(inputstring){
  //Remove brackets () and []
  inputstring = inputstring.replace(/[()\[\]]/g, "");

  //Remove whitespace
  inputstring= inputstring.replace(/\s+/g, "");
  let newinputstring=""

  let oddSpacing=0
  for (let i=0; i<inputstring.length;i++){s
    newinputstring+=inputstring[i]

    if(inputstring[(i+1)%inputstring.length]!="'" &&inputstring[(i+1)%inputstring.length]!="2" ){
      newinputstring+=" "
    }

  }
  newinputstring=newinputstring.trim()
  return newinputstring

}

let OllLists=[resolvedOll]
// let PermIndex=0
// console.log("Nothing.",pathCalculated,labsPageTrue)
return (
  
  <>

  {labsPageTrue && resolvedPll &&

    
    <div className="RecCont"  ref={(el)=> setOverlayRef(el,0)}> 
                   
                    <CaseImage
                        size={cubeSize}
                        alg={(pllWithAUF.current).replace(/\s+/g, "")+" y2"}
                        caseSetDetails={ScrambleVisualizerDetails}
                        co="40"
                    ></CaseImage>

                    <div  className='CpRecOverlay' style={{height:`${cubeSize*160/200+10}px`,width:`${cubeSize*160/200+9}px`,marginTop:`${-21+cubeSize/10}px`}}>
                      {
                      pathCalculated && barMovementWanted && resolvedOll &&(
                      // pathCalculated && barConnectWanted && resolvedOll &&(
                      <>
                      
                      {
                        //In this array to prevent outline from overlapping with connecting lines
                        Array.from({ length: 5 }, (_, i) => i).map(i => (
                        <>
                        <svg style={{position:"absolute"}}id="GoodLine" width="100%" height="100%">
                          
                          <path
                            d={overlayPaths?.centerOutLine?.[i] || ""}
                            //fill={overlayPaths?.[4]?.[i][1] || "black"}
                            fill={"rgba(248, 246, 246, 1)"}
                            fillRule="evenodd"
                            stroke="rgba(44, 44, 44, 1)"
                            strokeWidth="1"
                            strokeLinejoin="round"
                            filter="url(#shadow)"
                          />
                      </svg>

                      <svg id="SmallCirclePath" style={{height:`${cubeSize*160/200+10}px`,width:`${cubeSize*160/200+10}px`,zIndex: "100",position:"absolute"}}>

                        <path
                            d={overlayPaths?.noMovementCircle[i]||""}
                            fill={"black"}
                            stroke="rgba(255, 255, 255, 1)"
                            strokeWidth="0.5"
                            strokeLinejoin="round"
                            
                        />
                      </svg>
                      </>
                        ))}

                        {
                          Array.from({length:4},(_,i)=>i).map(i=>(
                          <>
                          {Array.from({ length: 2 }, (_, j) => j).map(j => (
                        <>
                        
                        <svg style={{position:"absolute"}}id="ConnectingLines" width="100%" height="100%" >
                          
                          <path
                            d={overlayPaths?.connectingLines?.[i][j].linePath || ""}
                            fill={overlayPaths?.combinedColorList?.[i][0] || "black"}
                            
                            stroke="rgba(44, 44, 44, 1)"
                            strokeWidth="1"
                            strokeLinejoin="round"
                            
                            
                            transform={`rotate(${overlayPaths?.connectingLines?.[i][j].lineRotation || "0"} ${overlayPaths?.connectingLines?.[i][j].lineRotationCoordX ||"0"} ${overlayPaths?.connectingLines?.[i][j].lineRotationCoordY ||"0"})`}
                          />
                          
                      </svg>
                      </>
                      ))} 
                      </>
                      ))
                        }
                        {
                        
                      Array.from({ length: 5 }, (_, i) => i).map(i => (
                        <>                            
                          <svg style={{position:"absolute"}}id="PointingArrow" width="100%" height="100%" >
                        <path
                            d={overlayPaths?.arrow?.[i].arrowPath||""}
                            fill={overlayPaths?.combinedColorList?.[i][1] || "purple"}
                          stroke="rgba(0, 0, 0, 1)"
                            strokeWidth="1.5"
                            strokeLinejoin="round"
                            transform={`rotate(${overlayPaths?.arrow?.[i].arrowRotation || "0"} ${overlayPaths?.arrow?.[i].arrowRotationCoordX ||"0"} ${overlayPaths?.arrow?.[i].arrowRotationCoordY ||"0"})`}
                        />
                        
                      </svg>
                      
                        <svg style={{position:"absolute"}}id="CirclePath" width="100%" height="100%" >
                          <path
                              d={overlayPaths?.centerCircle?.[i]||""}
                              fill={overlayPaths?.combinedColorList?.[i][1] || ""}
                            stroke="rgba(22, 22, 22, 1)"
                            strokeWidth="1"
                          />
                        </svg>

                      </>))
                      } 
                      
                      
                      {/* <svg style={{position:"absolute", zIndex:"100"}}id="GoodLine" width="100%" height="100%">

                          
                          <path
                            d={"M 58,54 L 58,56 L 133,56 L 133,54 Z "}
                            fill={"rgba(207, 1, 1, 1)"}
                            stroke="rgba(255, 0, 234, 1)"
                            strokeWidthstrokeWidth="0.1"
                            filter="url(#shadow)"
                            transform="rotate(45)"
                          />
                      </svg>                              */}
                      </>
                      )
                  }
                  {resolvedOll&& arrowsInfoGen(resolvedOll,permIndex,cubeSize,cpWanted).map((arrow, i) => (
                  <svg
                  key={i}
                  width="100%"
                  height="100%"
                  style={{ position: "absolute" }}
                  >
                  <path
                      d={arrow.path}
                      fill={arrow.color}
                      stroke="rgba(0,0,0,1)"
                      strokeWidth="1"
                      transform={`rotate(${arrow.rotation} ${arrow.rotateX} ${arrow.rotateY})`}
                  />
                  </svg>
              ))}
                  </div>
                    <div className='CpGridOverlay' style={{height:`${cubeSize*160/200}px`,width:`${cubeSize*160/200}px`,marginTop:`${-21+cubeSize/10}px`}}>
                  
                      </div>
                    </div>
  }  

{console.log("Barpers3",resolvedOll?.algs,pllWithAUF.current)}
  {!labsPageTrue && resolvedOll && resolvedPll&&(
    <>
                    <div className="RecCont"  ref={(el)=> setOverlayRef(el,0)}> 
                    
                    <CaseImage
                        size={cubeSize}
                        alg={(resolvedOll.algs+" "+pllWithAUF.current).replace(/\s+/g, "")+" y2"}
                        caseSetDetails={ScrambleVisualizerDetails}
                        co="40"
                    ></CaseImage>
                    
                    <div  className='CpRecOverlay' style={{height:`${cubeSize*160/200+10}px`,width:`${cubeSize*160/200+9}px`,marginTop:`${-21+cubeSize/10}px`}}>
                       {console.log("Yerrr",overlayPaths,refsReady,pathCalculated,barMovementWanted,resolvedOll)}
                   
                      {
                      pathCalculated && barMovementWanted &&(
                      // pathCalculated && barConnectHintNum &&(                      
                      <>
                      {console.log("NoMovCircle",!copyBarConnectHintNum,barMovementWanted)}
                      
                      {barMovementWanted &&
                        //In this array to prevent outline from overlapping with connecting lines
                        Array.from({ length: 5 }, (_, i) => i).map(i => (
                          barConnectHintIndicesRef.current.includes(i) && 
                        <>

                        <svg style={{position:"absolute"}}id="GoodLine" width="100%" height="100%">
                          
                          <path
                            d={overlayPaths?.centerOutLine?.[i] || ""}
                            //fill={overlayPaths?.[4]?.[i][1] || "black"}
                            fill={"rgba(248, 246, 246, 1)"}
                            fillRule="evenodd"
                            stroke="rgba(44, 44, 44, 1)"
                            strokeWidth="1"
                            strokeLinejoin="round"
                            filter="url(#shadow)"
                          />
                      </svg>
                  

                      <svg id="SmallCirclePath" style={{height:`${cubeSize*160/200+10}px`,width:`${cubeSize*160/200+10}px`,zIndex: "100",position:"absolute"}}>

                        <path
                            d={overlayPaths?.noMovementCircle[i]||""}
                            fill={"black"}
                            stroke="rgba(255, 255, 255, 1)"
                            strokeWidth="0.5"
                            strokeLinejoin="round"
                            
                        />
                      </svg>
                      </>
                        ))}

                        {
                          Array.from({length:4},(_,i)=>i).map(i=>(
                          <>
                          {Array.from({ length: 2 }, (_, j) => j).map(j => (
                        <>
                        {console.log("2ConnectingLines",copyBarConnectHintNum==null,overlayPaths?.connectingLines?.[i][j].linePath)}
                        {(copyBarConnectHintNum===null || barConnectHintIndicesRef.current.includes(i)) && //Can use to disable colors of connecting lines
                        <svg style={{position:"absolute"}}id="ConnectingLines" width="100%" height="100%" >
                          
                          <path
                            d={overlayPaths?.connectingLines?.[i][j].linePath || ""}
                            fill={overlayPaths?.combinedColorList?.[i][0] || "black"}
                            
                            stroke="rgba(44, 44, 44, 1)"
                            strokeWidth="1"
                            strokeLinejoin="round"
                            
                            
                            transform={`rotate(${overlayPaths?.connectingLines?.[i][j].lineRotation || "0"} ${overlayPaths?.connectingLines?.[i][j].lineRotationCoordX ||"0"} ${overlayPaths?.connectingLines?.[i][j].lineRotationCoordY ||"0"})`}
                          />
                          
                      </svg>}
                      </>
                      ))} 
                      </>
                      ))
                        }
                        {
                        
                      Array.from({ length: 5 }, (_, i) => i).map(i => (
                        <>                   
                        {console.log("ArrowPath",overlayPaths?.arrow?.[i].arrowPath)}
                        { (copyBarConnectHintNum==null ||  barConnectHintIndicesRef.current.includes(i+5)) && //Can be used to disable arrow of color       
                          <svg style={{position:"absolute"}}id="PointingArrow" width="100%" height="100%" >
                        <path
                            d={overlayPaths?.arrow?.[i].arrowPath||""}
                            fill={overlayPaths?.combinedColorList?.[i][1] || "purple"}
                          stroke="rgba(0, 0, 0, 1)"
                            strokeWidth="1.5"
                            strokeLinejoin="round"
                            transform={`rotate(${overlayPaths?.arrow?.[i].arrowRotation || "0"} ${overlayPaths?.arrow?.[i].arrowRotationCoordX ||"0"} ${overlayPaths?.arrow?.[i].arrowRotationCoordY ||"0"})`}
                        />
                        
                      </svg>
}                     {console.log("CirclePath",overlayPaths?.centerCircle?.[i])}
                      {(copyBarConnectHintNum==null || barConnectHintIndicesRef.current.includes(i)) && //Used to disable cirlepath
                      
                        <svg style={{position:"absolute"}}id="CirclePath" width="100%" height="100%" >
                          <path
                              d={overlayPaths?.centerCircle?.[i]||""}
                              fill={overlayPaths?.combinedColorList?.[i][1] || ""}
                            stroke="rgba(22, 22, 22, 1)"
                            strokeWidth="1"
                          />
                        </svg>
                        }


                      </>))
                      } 
                      
                      
                      {/* <svg style={{position:"absolute", zIndex:"100"}}id="GoodLine" width="100%" height="100%">

                          
                          <path
                            d={"M 58,54 L 58,56 L 133,56 L 133,54 Z "}
                            fill={"rgba(207, 1, 1, 1)"}
                            stroke="rgba(255, 0, 234, 1)"
                            strokeWidthstrokeWidth="0.1"
                            filter="url(#shadow)"
                            transform="rotate(45)"
                          />
                      </svg>                              */}
                      </>
                      )
                  }
                  {arrowsInfoGen(resolvedOll,permIndex,cubeSize,cpWanted).map((arrow, i) => (
                  <svg
                  key={i}
                  width="100%"
                  height="100%"
                  style={{ position: "absolute" }}
                  >
                  <path
                      d={arrow.path}
                      fill={arrow.color}
                      stroke="rgba(0,0,0,1)"
                      strokeWidth="1"
                      transform={`rotate(${arrow.rotation} ${arrow.rotateX} ${arrow.rotateY})`}
                  />
                  </svg>
              ))}
                  </div>
                    <div className='CpGridOverlay' style={{height:`${cubeSize*160/200}px`,width:`${cubeSize*160/200}px`,marginTop:`${-21+cubeSize/10}px`}}>
                  
                      </div>
                    </div>
                    

    </>
  )}

  </>

)

}

export default BarPersevationOverlay



