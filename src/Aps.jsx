import { Link } from "react-router-dom"
function Aps() {
    return (
      
<div className="ml-[640px] mt-[200px] hover:bg-[#FAF6F2] w-[200px] h-[200px] p-[35px] pl-[46px]  rounded-full" >
      <Link to='/cake'>
             <img className="w-[100px] h-[100px] border-[3px] border-[#9E795A] rounded-full object  " src="/home.jpg" alt="" />
    <h2 className="text-[#9E795A] text-2xs  font-semibold  ">Home Cooking</h2>
        </Link>
   
</div>
    )
}

export default Aps
