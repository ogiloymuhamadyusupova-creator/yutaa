import { Link } from "react-router-dom"
function Ozi() {
    return (

         <div className=" h-[627px] text-center p-[30px]   ">
                <h2 className=" text-[#702bb1] text-6xl font-bold  ">
                    Design and Development <br />
                    For Your Business
                </h2>
                <div className="flex gap-[150px] ml-[30px]  mt-[80px]    ">
                    <div className="flex text-left  ">
                        <img className="w-[120px] h-[120px]   " src="/7.png" alt="" />
                        <div>
                            <h1 className="text-[#702bb1] font-semibold text-xl  mt-[10px]    ">1. STRATEGY</h1>
                            <p className="text-gray-500  ">
                                Sample text. Click to select the text box. Click again or double click to <br /> start editing the text.</p>
                        </div>
                    </div>
                    <div className="flex text-left   ">
                        <img className="w-[120px] h-[120px]   " src="/7.png" alt="" />
                        <div>
                            <h1 className="text-[#702bb1] font-semibold text-xl  mt-[10px]    ">1. STRATEGY</h1>
                            <p className="text-gray-500  ">
                                Sample text. Click to select the text box. Click again or double click to <br /> start editing the text.</p>
                        </div>
                    </div>
                </div>
                <div className="flex gap-[150px] ml-[30px]  mt-[80px]    ">
                    <div className="flex text-left  ">
                        <img className="w-[120px] h-[120px]   " src="/7.png" alt="" />
                        <div>
                            <h1 className="text-[#702bb1] font-semibold text-xl  mt-[10px]    ">1. STRATEGY</h1>
                            <p className="text-gray-500  ">
                                Sample text. Click to select the text box. Click again or double click to <br /> start editing the text.</p>
                        </div>
                    </div>
                    <div className="flex text-left   ">
                        <img className="w-[120px] h-[120px]   " src="/7.png" alt="" />
                        <div>
                            <h1 className="text-[#702bb1] font-semibold text-xl  mt-[10px]    ">1. STRATEGY</h1>
                            <p className="text-gray-500  ">
                                Sample text. Click to select the text box. Click again or double click to <br /> start editing the text.</p>
                        </div>
                    </div>
                </div>
                <Link to='/qilgan'></Link>
                <p className="text-gray-500 mt-[50px] ">image from <a href="">Freepik</a></p>
            </div>
    )
}
export default Ozi
