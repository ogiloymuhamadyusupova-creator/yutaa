import { Link } from "react-router-dom"
function Cake() {
    return (
<div className="katta relative  p-[50px]  ">
    <h2 className="mm text-5xl text-pink-300 ml-[100px]  ">"If you like sweets, learn to prepare them <br /> with me."</h2>
    <div className="flex   ">
 <img className="cc w-[200px] h-[400px]  rounded-[70px] border-[15px] border-[#F0D8E2] "  src="/sibastyan.jpg" alt="" />
    <img className=" vv w-[230px] h-[400px]  rounded-[70px] border-[15px] border-[#F0D8E2] "  src="/cute.jpg" alt="" />

    <img className=" rr w-[230px] h-[400px]  rounded-[70px] border-[15px] border-[#F0D8E2] "  src="/cake.jpg" alt="" />

    <img className=" tt w-[230px] h-[400px]  rounded-[70px] border-[15px] border-[#F0D8E2] "  src="/papcake.jpg" alt="" />
    <img className=" yy w-[230px] h-[400px]  rounded-[70px] border-[15px] border-[#F0D8E2] "  src="/love.jpg" alt="" />

    </div>
    <Link to='/pap'>
 <a href="">
    <div className=" mt-[600px] ml-[600px] w-[150px] h-[50px] bg-pink-300  text-[#fff] rounded-[20px] p-[12px] pl-[25px] hover:bg-[#fff] hover:border-2 border-pink-300 hover:text-pink-300 ">
        LEARN MORE
    </div>
   </a>
    </Link>
  

</div>




    )
}


export default Cake