import { Navbar } from "./components/navbar.jsx"
import { Icons1 } from "./components/icons1.jsx"
import tick from "./assets/Subtract.png"
import { Text } from "./components/text.jsx"
import { Button } from "./components/button.jsx"
import Button2 from "./components/button2.jsx"
import { Biv } from "./components/div.jsx"
import { Biv2 } from "./components/div2.jsx"
import img from "./assets/Image (1).png"
import { Toggle } from "./components/toggle.jsx"
import { Biv3 } from "./components/div3.jsx"
import { Biv4 } from "./components/div3.jsx"
import { Boxes } from "./components/boxes.jsx"
import { Boxes2 } from "./components/boxes.jsx"
import { G } from "./components/c.jsx"
import k1 from "./assets/k3.png"
import k2 from "./assets/k1.png"
import k3 from "./assets/k2.png"
import { J } from "./components/c.jsx"
import Bs from "./components/Bs.jsx"
import Green from "./components/green.jsx"
import { Arrow } from "./components/buttonArrow.jsx"
import { Arrow2 } from "./components/buttonArrow.jsx"
import Footer from "./components/footer.jsx"

export default function App() {
  return (
    <div className="main">

<Navbar/>

<header className="py-[50px] px-[20px] md:px-[80px] bg-[#1A1A1A]">

<div className="flex md:flex-row flex-col md:gap-[0px] gap-[40px] ">

<div className="flex flex-col items-center text-center md:text-start md:items-start gap-[30px]">

  <div className="flex  items-center gap-[10px] py-[8px] px-[11px] bg-[#262626] rounded-[61px] w-[278px]">
<img src={tick} alt="" className="w-[20px] h-[20px]"/>
<p className="text-[white] text-[14px] font-light w-[278px]">No LLC Required, No Credit Check.</p>
  </div>

<Text text1="Welcome to YourBank Empowering Your" text2="Financial Journey"/>
<p className="text-[white] font-light">At YourBank, our mission is to provide comprehensive banking solutions that empower individuals and businesses to achieve their financial goals. We are committed to delivering personalized and innovative services that prioritize our customers' needs.</p>
<Button text="Open Account"/>



</div>

<div>

<div className="flex items-center gap-[20px] bg-[#22251B] rounded-[10px] p-[10px] w-[188px]">
<button className="text-[#1A1A1A] text-[20px] rounded-[50%]  w-[38px] h-[38px] bg-[#CAFF33]  ">+</button>
<div>
  <p className="text-[white] text-[17px] font-medium">+ $5000,00</p>
  <p className="text-[white] text-[13px] font-light">Monthly Income</p>

</div>
</div>

<div className="border-[#383838] border-1 bg-[#1A1A1A] p-[20px] rounded-[10px] flex flex-col gap-[30px]">
  <p className="text-[white] font-medium text-[17px]">Your Transactions</p>

<div className="flex flex-col gap-[10px]">
  <Biv/>
  <Biv/>
  <Biv/>

</div>

<p className="text-[white] font-medium text-[17px]">Money Exchange</p>

<div className="grid grid-cols-2 ">
  <Biv2>
<div className="flex items-center gap-[20px]">
  <img src={img} alt="" />
  <p className="text-[white] text-[15px] font-medium">USD</p>
</div>
<p className="text-[white] font-light text-[13px]">United States Dollar</p>
  </Biv2>

  <Biv2>
<div className="flex items-center gap-[20px]">
  <img src={img} alt="" />
  <p className="text-[white] text-[15px] font-medium">INR</p>
</div>
<p className="text-[white] font-light text-[13px]">Indian Rupees</p>
  </Biv2>

  <Biv2>
    <p className="text-[white] font-bold text-[17px]">5,00000</p>
    
  </Biv2>

  <Biv2>
    <p className="text-[white] font-bold text-[17px]">12,00</p>
    
  </Biv2>


</div>
  <button className="text-[#D1FF4D] text-[15px] bg-[#22251B] md:w-[445px] p-[10px] rounded-[71px]">Exchange</button>


</div>

  <Icons1/>


</div>

</div>



</header>

<section >
  <div className="flex md:flex-row flex-col md:text-start text-center items-center gap-[30px]">
    <div>
      <Text text1="Our" text2=" Products" text3="Discover a range of comprehensive and customizable banking products at YourBank, designed to suit your unique financial needs and aspirations"/>
    </div>

    <Toggle/>
  </div>

<div className="grid gap-[20px] grid-cols-1  md:grid-cols-3 items-center py-[100px]">
<Biv3 im={k1} text="Checking Accounts"/>
<Biv4 im={k2} text="Saving Accounts" />
<Biv3 im={k3} text="Loans and Mortgages"/>

</div>


</section>


<section >
  <div className="flex md:text-start text-center flex-col gap-[90px]">
<Text text2="Use Cases" text3="At YourBank, we cater to the diverse needs of individuals and businesses alike, offering a wide range of financial solutions"/>

<Boxes/>
<Boxes2/>

</div>
</section>


<section className="flex flex-col md:text-start text-center gap-[90px]">
  <Text text1="Our" text2=" Features" text3="Experience a host of powerful features at YourBank, including seamless online banking, secure transactions, and personalized financial insights, all designed to enhance your banking experience"/>
  <div className="flex md:flex-row flex-col md:items-start items-center gap-[30px]">

<Bs/>

<G/>

  </div>
</section>

<section className="flex md:text-start text-center items-center flex-col gap-[90px]">
<Text text1="Frequently " text2="Asked Questions" text3="Still you have any questions? Contact our Team via support@yourbank.com"/>
<J/>
<Button2 text="Load All FAQ's ^"/>

</section>

<section className="flex flex-col gap-[90px]" >
  <div className="flex md:flex-row flex-col items-center md:gap-[0px] gap-[30px] md:items-end md:text-start text-center justify-between">
<Text text1="Our" text2="Testimonials" text3="Discover how YourBank s trust us for a secure and prosperous financial journey"/>
<Toggle/>
  </div>
<div className="md:grid hidden  grid-cols-3 gap-[30px]">
<div className="relative">
<Green name="John D"/>
<Arrow2/>
</div>
<Green name="Sara T"/>
<div className="relative">
<Green name="Emily G"/>
<Arrow/>
</div>

</div>

<div className="flex md:hidden">
<Green name="John D"/>
</div>



</section>



<section>
  <div className="bg-[#1C1C1C] border border-[#262626] p-[40px] rounded-[20px] md:flex-row flex-col flex justify-between items-center">
 <div className="md:w-[500px] ">
    <Text text1="Start Your Financial Journey whith" text2="YourBank today!" text3="Ready to take control of your finances? Join YourBank now, and let us help you achieve your financial goals with our tailored solutions and exceptional customer service"/>

 </div>
 <Button text="Open Account"/>
  </div>
 
</section>


<Footer/>

    </div>
  )
}
