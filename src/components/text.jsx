

export  function Text(props) {
  return (
   <div className="flex flex-col gap-[30px]">
   <h1 className="text-[38px] text-[white] font-bold ">{props.text1} <span className="text-[38px] text-[#CAFF33] font-bold"> {props.text2}</span></h1>
   <p className="text-[#B3B3B3] text-[18px] font-light">{props.text3}</p>
   </div>
  )
}
