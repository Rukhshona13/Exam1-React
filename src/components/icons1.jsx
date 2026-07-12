import p1 from "../assets/p1.png"
import p2 from "../assets/p2.png"


export  function Icons1() {
  return (
    <div className="rounded-[70px] bg-[#22251B] md:w-[370px] p-[5px] mt-[20px] flex  items-center gap-[10px] text-[white]">
<p className="text-[15px] font-medium">Supported Currency</p>

<button className="w-[176px] p-[5px] rounded-[47px] bg-[#1A1A1A] flex items-center gap-[20px] ">
<button className="w-[34px] h-[34px] rounded-[50%] bg-[#22251B] flex items-center p-[10px]"><img src={p1} alt="" /></button>
<button className="w-[34px] h-[34px] rounded-[50%] bg-[#22251B] flex items-center p-[10px] "><img src={p2} alt="" /></button>
<button className="w-[34px] h-[34px] rounded-[50%] bg-[#22251B] flex items-center p-[10px]"><img src={p1} alt="" /></button>
<button className="w-[34px] h-[34px] rounded-[50%] bg-[#22251B] flex items-center p-[10px]"><img src={p2} alt="" /></button>



</button>
    </div>
  )
}
