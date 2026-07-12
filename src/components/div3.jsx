

export  function Biv3(props) {
  return (
  <div className="flex flex-col md:text-start text-center items-center px-[20px] gap-[30px]">
<img src={props.im} alt="" />
<p className="md:text-[24px] text-[16px] text-[white] font-medium">{props.text}</p>
<p className="text-[#B3B3B3] text-[18px] font-light">Enjoy easy and convenient access to your funds with our range of checking account options. Benefit from features such as online and mobile banking, debit cards, and free ATM access. </p>
  </div>
  )
}


export  function Biv4(props) {
  return (
  <div className="flex flex-col md:text-start text-center items-center px-[20px] gap-[30px] border-1 border-l-[#262626] border-t-0 border-b-0 border-r-[#262626]">
<img src={props.im} alt="" />
<p className="md:text-[24px]  text-[16px] text-[white] font-medium">{props.text}</p>
<p className="text-[#B3B3B3] text-[18px] font-light">Enjoy easy and convenient access to your funds with our range of checking account options. Benefit from features such as online and mobile banking, debit cards, and free ATM access. </p>
  </div>
  )
}
