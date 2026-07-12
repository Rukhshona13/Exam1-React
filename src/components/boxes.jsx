import { Box } from "./box.jsx"
import { Box3 } from "./box3.jsx"


export function Boxes() {
  return (
    <div className="flex md:flex-row flex-col items-center gap-[50px]">
<Box/>

<Box3/>
    </div>
  )
}


export function Boxes2() {
  return (
    <div className="flex md:flex-row flex-col items-center gap-[50px]">
        <Box3/>
<Box/>


    </div>
  )
}
