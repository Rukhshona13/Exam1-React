import arrows from "../assets/Sub Container.png"

export  function Biv() {
  return (
    <div className="md:w-[445px]  p-[10px]  border-1 border-[#262626] bg-[#1C1C1C] rounded-[10px]">
        <div className="flex items-center gap-[10px]">
<img src={arrows} alt="" />
<div>
    <p className="text-[white] text-[15px] font-light"> Transaction</p>
    <p className="text-[white] text-[17px] font-medium">Joel Kenley</p>
</div>
<p className="text-[white] font-bold text-[20px]">-$68.00</p>
        </div>

    </div>
  )
}
