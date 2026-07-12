import logo from "../assets/logo.png";
import mail from "../assets/mail.png";
import phone from "../assets/phone.png";
import location from "../assets/location.png";
import { Icons4 } from "./icons4.jsx";
import facebook from "../assets/facebook.png";
import twitter from "../assets/twitter.png";
import linkedin from "../assets/linkedin.png";

export default function Footer() {
  return (
    <footer className=" bg-[#1C1C1C]">
      
      <div className="border-y border-[#262626] py-10 flex flex-col items-center gap-8">
        <img src={logo} alt="logo" />

        <div className="flex gap-10 text-white">
          <p>Home</p>
          <p>Careers</p>
          <p>About</p>
          <p>Security</p>
        </div>
      </div>

   
      <div className="border-b border-[#262626] py-8 flex justify-center">
        <div className="flex items-center gap-10 text-white">
          <div className="flex items-center gap-2">
            <img src={mail} alt="" />
            <p>hello@skillbridge.com</p>
          </div>

          <div className="flex items-center gap-2">
            <img src={phone} alt="" />
            <p>+91 91813 23 2309</p>
          </div>

          <div className="flex items-center gap-2">
            <img src={location} alt="" />
            <p>Somewhere in the World</p>
          </div>
        </div>
      </div>

     
      <div className="bg-[#1A1A1A] rounded-full mt-10 border-[#262626] border px-6 py-5 flex justify-between items-center">
        <div className="flex gap-4">
        <Icons4 im={facebook}/>
        <Icons4 im={twitter}/>
        <Icons4 im={linkedin}/>

          
          </div>

        <p className="text-[#B3B3B3]">
          YourBank All Rights Reserved
        </p>

        <div className="flex gap-4 text-[#B3B3B3]">
          <p>Privacy Policy</p>
          <span>|</span>
          <p>Terms of Service</p>
        </div>
      </div>
    </footer>
  );
}