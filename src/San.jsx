import { Link } from "react-router-dom"

function San() {
    return (
        <div className=" fs w-[1400px] p-[30px] gap-[40px] flex h-[720px] border-[5px] border-[#9E795A]  rounded-[30px] ml-[70px] bg-[#FAF6F2] text-[#6B4D30]  " >
        
    <div className=" w-[580px] h-[680px]  ml-[30px] ">
            <h2 className=" fo text-5xl mb-[10px] ">Turkish ♡ </h2>
            <h2 className=" dw text-5xl font-bold mb-[10px] " >SAN SIBASTIAN</h2>
            <p>SOFT, CHEWY & AESTHETIC JAPANESE TREAT ♡</p>
<h2 className="w-[200px] h-[40px] mb-[10px]  p-[8px] pl-[50px] rounded-[10px] mt-[20px] bg-[#AF9176]   ">INGREDIENTS</h2>
<p className="   ">♥  600g cream cheese (pishloqli krem) <br />♥  4 large eggs (tuxum) <br />♥  1 cup heavy cream (33-35% li qaymoq) <br />♥  1 cup sugar (shakar) <br />♥  1 tbsp cornstarch (makkajo'xori kraxmali) <br />♥  1 tsp vanilla extract (vanilin)</p>
<h2 className="w-[150px] h-[40px] mb-[10px]  p-[8px] pl-[50px] rounded-[10px] mt-[20px] bg-[#AF9176]   ">Steps</h2>
<p>01  Mix flour, sugar, and liquid in a bowl <br />02  Microwave for 2-3 mins, stirring halfway <br />03  Dust the work surface with cornstarch <br />04  Roll the warm dough and cut into circles <br />05  Fill with ice cream or fruit and wrap gently</p>
<h2  className=" fo text-4xl  font-semibold  mt-[20px]   ">♡ Perfect for sweet cravings & cozy cooking days</h2>
<div className="flex gap-[20px]  ">
<Link to='/pap'>
<h2 className="w-[150px] h-[40px] mb-[10px]  p-[8px] pl-[50px] rounded-[10px] mt-[20px] bg-[#AF9176]   ">Clouse</h2>

</Link>
<Link to='/svd'>
<h2 className="w-[150px] h-[40px] mb-[10px]  p-[8px] pl-[40px] rounded-[10px] mt-[20px] bg-[#AF9176]   ">Wath video</h2>
</Link>
</div>



            </div>
            
<img className=" absolute right-[70px] top-[5px] w-[440px] h-[710px] border-[3px]  p-[10px] border-[#9E795A]   rounded-tl-[55px] rounded-bl-[55px]  rounded-tr-[25px] rounded-br-[25px] " src="/san.jpg" alt="" />


        </div>
    )
}


export default San