import { Link } from "react-router-dom"

function Mochi() {
    return (
        <div className=" fs w-[1400px] p-[30px] gap-[40px] flex h-[720px] border-[5px] border-[#9E795A]  rounded-[30px] ml-[70px] bg-[#FAF6F2] text-[#6B4D30]  " >
        
    <div className=" w-[580px] h-[680px]  ml-[30px] ">
            <h2 className=" fo text-5xl mb-[10px] ">Japanese ♡ </h2>
            <h2 className=" dw text-5xl font-bold mb-[10px] " >MOCHI DESSERT</h2>
            <p>SOFT, CHEWY & AESTHETIC JAPANESE TREAT ♡</p>
<h2 className="w-[200px] h-[40px] mb-[10px]  p-[8px] pl-[50px] rounded-[10px] mt-[20px] bg-[#AF9176]   ">INGREDIENTS</h2>
<p className="   ">♥  1 cup glutinous rice flour (yopishqoq guruch uni) <br />♥  ¼ cup sugar (shakar) <br />♥  1 cup water or milk (suv yoki sut) <br />♥  1 tbsp vegetable oil (o'simlik yog'i) <br />♥  Cornstarch for dusting (makkajo'xori kraxmali) <br />♥  Ice cream or fresh strawberries for filling (muzqaymoq yoki qulupnay)</p>
<h2 className="w-[150px] h-[40px] mb-[10px]  p-[8px] pl-[50px] rounded-[10px] mt-[20px] bg-[#AF9176]   ">Steps</h2>
<p>01  Mix flour, sugar, and liquid in a bowl <br />02  Microwave for 2-3 mins, stirring halfway <br />03  Dust the work surface with cornstarch <br />04  Roll the warm dough and cut into circles <br />05  Fill with ice cream or fruit and wrap gently</p>
<h2  className=" fo text-4xl  font-semibold  mt-[20px]   ">♡ Perfect for sweet cravings & cozy cooking days</h2>
<div className="flex gap-[20px]  ">
<Link to='/pap'>
<h2 className="w-[150px] h-[40px] mb-[10px]  p-[8px] pl-[50px] rounded-[10px] mt-[20px] bg-[#AF9176]   ">Clouse</h2>

</Link>
<Link to='/video'>
<h2 className="w-[150px] h-[40px] mb-[10px]  p-[8px] pl-[40px] rounded-[10px] mt-[20px] bg-[#AF9176]   ">Wath video</h2>
</Link>
</div>



            </div>
            
<img className=" absolute right-[70px] top-[5px] w-[440px] h-[710px] border-[3px]  p-[10px] border-[#9E795A]   rounded-tl-[55px] rounded-bl-[55px]  rounded-tr-[25px] rounded-br-[25px] " src="/mochi.jpg" alt="" />


        </div>
    )
}


export default Mochi