import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useEffect ,useState} from "react";
export default function App(){
    const [path,setpath] =useState("M 10 250 Q 250 250 490 250")
   const svg = (e)=>{
    setpath(`M 10 250 Q ${e.nativeEvent.offsetX} ${e.nativeEvent.offsetY} 490 250`)
   }
   const resetPath=()=>{
gsap.to("#curve",{
    attr:{d:"M 10 250 Q 250 250 490 250"},
    duration:1,
    ease: "elastic.out(1,0.1)"
})
   }

   
    useGSAP(()=>{
        gsap.to("#curve",{
            attr:{d:path}
        })
    },[path])
    return (
        <div className= "div1" style={{
            display: "flex",
  justifyContent: "center",
  alignItems: "center"
        }}>
    <div 
     onMouseMove={svg} onMouseLeave={resetPath}><svg
    width="500" height = "500">
        <path id="curve" d="M 10 250 Q 250 250 490 250"
        stroke="white" strokeWidth="2" fill="transparent"/>
    </svg>
    </div>
    </div>
    )
}