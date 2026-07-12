import arrow from "../assets/Icon (4).png"

export function Arrow() {
  return (
    <div className="h-[322px] w-[200px] right-[0px] flex items-center justify-end absolute top-[0px] 
    bg-gradient-to-r from-transparent via-[#0f0f0f50] to-[#0f0f0fa1]">
      <button className="w-[62px] h-[62px] p-[12px] bg-[#1C1C1C] rounded-[50%] border border-[#262626]">
        <img src={arrow} alt="" />
      </button>
    </div>
  )
}

import img2 from "../assets/Icon.png"

export function Arrow2() {
  return (
    <div className="h-[322px] w-[200px] left-[0px] flex items-center justify-start absolute top-[0px]
    bg-gradient-to-l from-transparent via-[#0f0f0f50] to-[#0f0f0fa1]">
      <button className="w-[62px] h-[62px] p-[12px] bg-[#1C1C1C] rounded-[50%] border border-[#262626]">
        <img src={img2} alt="" />
      </button>
    </div>
  )
}