import img from "../assets/Text.png"

export default function Green(props) {
  return (
    <div className="flex flex-col text-center px-[20px] gap-[50px]">
        <div className="flex items-center gap-[20px]">
           <hr className="flex-1 border-t border-[#262626]" />
            <img src={img} alt="" />
            <hr className="flex-1 border-t border-[#262626]" />
        </div>
        <p className="text-[white] ">I recently started my own business, and YourBank has been instrumental in helping me set up my business accounts and secure the financing I needed. Their expert guidance and tailored solutions have been invaluable.</p>
        <p className="text-[#CAFF33] font-medium text-[18px] ">{props.name}</p>
    </div>
  )
}
