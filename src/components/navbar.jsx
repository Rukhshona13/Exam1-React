  import logo from "../assets/Logo.png"
import { Button } from "./button.jsx"




export  function Navbar() {
  return (
    <div className="bg-[#1A1A1A] py-[20px] px-[10px] md:px-[80px]">
    <div className="flex  items-center justify-between bg-[#1C1C1C] p-[20px]  border-1 border-[#262626] rounded-[100px]">
<img src={logo} alt="" />
<div className="text-white text-[18px] hidden md:flex items-center gap-[26px]">

<div className="p-[10px] rounded-[82px] bg-[#262626]">
    <p>Home</p>
</div>
<p>Careers</p>
<p>About</p>
<p>Security</p>

</div>

<div className="flex items-center gap-[30px]">
    <button className="text-white">Sign Up</button>
    <Button text="Login"/>
</div>

    </div>
    </div>
  )
}
