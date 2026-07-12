import { arr1 } from "../const/arr1.jsx"
import { arr2 } from "../const/arr1.jsx"


import arrow2 from "../assets/Icon (3).png"



export  function G() {
  return (
   <div className="grid  md:grid-cols-2 gap-[30px]">

{
    arr1.length>0?arr1.map((el)=>(
<div key={el.id} className="bg-[#1C1C1C] border border-[#262626] flex flex-col gap-[30px] rounded-[12px] p-[40px]">
<div className="flex items-center justify-between">
    <h1 className="text-[white] text-[22px] font-medium">{el.title}</h1>
    <img src={arrow2} alt="" />
</div>
<p className="text-[#B3B3B3] font-light">{el.text}</p>
</div>
    )):<h1 className="text-white">No Cards</h1>
}





   </div>
  )
}



export  function J() {
  return (
   <div className="grid md:grid-cols-2 gap-[30px]">

{
    arr1.length>0?arr1.map((el)=>(
<div key={el.id} className=" border border-[#262626] flex flex-col gap-[20px] rounded-[12px] p-[40px] ">

    <h1 className="text-[white] text-[22px] font-medium">{el.title}</h1>
   <hr className="text-[#262626]"/>
<p className="text-[#B3B3B3] font-light">{el.text}</p>
</div>
    )):<h1 className="text-white">No Cards</h1>
}





   </div>
  )
}
