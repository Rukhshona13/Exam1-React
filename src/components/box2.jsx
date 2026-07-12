

export  function Box2(props) {
  return (
    <div className="bg-[#1A1A1A] flex flex-col items-center gap-[24px] border-1 text-center border-[#262626] p-[30px] rounded-[16px]">
<img src={props.im} alt="" />
<p className="text-[white] text-[20px] font-medium">{props.text}</p>
    </div>
  )
}
