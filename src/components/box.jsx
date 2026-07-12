import i1 from "../assets/i1.png"
import i2 from "../assets/i2.png"
import i3 from "../assets/i3.png"
import i4 from "../assets/i4.png"
import { Box2 } from "./box2.jsx"

export  function Box() {
  return (
    <div className="md:w-[1200px] h-[534px] p-[40px] box-border bg-[#1C1C1C] rounded-[20px] grid grid-cols-2 gap-[20px]">

<Box2 text="Managing Personal Finances" im={i1}/>
<Box2 text="Saving for the Future" im={i2}/>
<Box2 text="Homeownership" im={i3}/>
<Box2 text="Education Funding" im={i4}/>


    </div>
  )
}
