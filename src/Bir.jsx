import { Link } from "react-router-dom"
function Bir() {
    return (
        <div>
            <div className=" kata p-[130px] pl-[230px] pt-[-300px] text-[#fff] ">
               
                <h2 className="text-6xl text-[#fff] font-bold mb-[20px] ">Digital product <br /> marketing agency</h2>
                <p className="text-xl ">Delectus recteque has ne, no pro tation commodo. <br /> Ea libris utamur vix, in sumo augue soluta vis.</p>
                <p className="text-xl ">Image from <a className="text-orange-300 font-semibold   " href="">Freepik</a></p>
                <div className="w-[570px] h-[87px] bg-gray-200 p-[18px] gap-[20px] mt-[30px] flex ">
                    <input className="w-[388px] h-[45px] bg-[#fff] pl-[15px]  rounded-[20px]   " type="text" placeholder="Enter a valid email adress" />
                    <Link to='/biri'>
                        <div className="w-[121px] h-[45px] bg-purple-400 rounded-[20px]  p-[5px] pl-[25px] text-xl font-semibold  ">SUBMIT</div>

                    </Link>
                </div>
                <div className="flex gap-[30px] mt-[40px]    ">
                    <div className="w-[64px] h-[64px] bg-orange-300 rounded-[15px]    "></div>
                    <h1 className="text-4xl  font-semibold   mt-[10px]  hover:text-orange-300    "> +88 (90) 234 56 76</h1>
                </div>
                <h2 className="text-xl mt-[10px]     ">info@sample.com</h2>
            </div>






            <div className="p-[80px]    ">
                <div className="flex gap-[80px] ml-[250px]  ">
                   
                    <img src="/5.png" alt="" />
                    <img src="/2.png" alt="" />

                    <img src="/3.png" alt="" />
                    <img src="/6.png" alt="" />
                    <img src="/4.png" alt="" />


                </div>
                <div className="flex">
                    <div>
                        <img className="w-[485px] hj-[485px]  ml-[100px] mt-[50px] p-[20px]  " src="/girl.png" alt="" />
                        <p className="text-xl text-center ml-[50px]  ">Sample text. Click to Image from <br /> <a className="text-purple-400 font-semibold   " href="">Freepik</a>  the Text Element.</p>
                    </div>
                    <div className="ml-[60px]   ">


                        <div className=" dl w-[460px] h-[151px] rounded-[20px] p-[10px] mt-[80px]      ">
                            <img className=" text-[#fff] bg-purple-300 rounded-full w-[65px] h-[65px] p-[10px] ml-[180px] " width="50" height="50" src="https://img.icons8.com/ios/50/globe--v1.png" alt="globe--v1" />
                            <h2 className="text-2xl pl-[65px] pt-[20px] font-semibold   ">Discover, Explore the Product</h2>

                        </div>
                        <div className=" dl w-[460px] h-[151px] rounded-[20px] p-[10px]  mt-[40px]     ">
                            <img className=" text-[#fff] bg-orange-300 rounded-full w-[65px] h-[65px] p-[10px] ml-[180px] " width="50" height="50" src="https://img.icons8.com/ios/50/globe--v1.png" alt="globe--v1" />
                            <h2 className="text-2xl pl-[65px] pt-[20px] font-semibold   ">Discover, Explore the Product</h2>

                        </div>
                        <div className=" dl w-[460px] h-[151px] rounded-[20px] p-[10px]   mt-[40px]     ">
                            <img className=" text-[#fff] bg-green-300 rounded-full w-[65px] h-[65px] p-[10px] ml-[180px] " width="50" height="50" src="https://img.icons8.com/ios/50/globe--v1.png" alt="globe--v1" />
                            <h2 className="text-2xl pl-[65px] pt-[20px] font-semibold   ">Discover, Explore the Product</h2>

                        </div>
                    </div>
                </div>



                <div className=" dl w-[1140px] h-[230px] rounded-[30px] ml-[100px] mt-[40px] p-[40px] text-[45px] font-semibold flex ">
                    <h2 >Convert more customers <br />    and grow more revenue now</h2>
                    <Link to='/birin'>
                        <div className="w-[221px] text-[#fff] h-[65px] bg-purple-400 rounded-[20px] ml-[190px]  mt-[35px] p-[15px] pl-[30px] text-2xl font-semibold  ">GET STARTED</div>
                    </Link>
                </div>

            </div>

            <div className="w-[100%] h-[707px]   bg-[#9ebed8] flex  p-[100px] pt-[180px] pl-[200px] ">
                <div className="w-[570px]  h-[554px]            ">
                    <h2 className="text-5xl text-[#fff] font-semibold mb-[20px] ">Make your marketing <br /> more effective</h2>
                    <p className="text-xl ">Delectus recteque has ne, no pro tation commodo. <br /> Ea libris utamur vix, in sumo augue soluta vis. <br />suspendisse interdum consectetur libero. </p>
                    <p className="text-xl ">Image from <a className="text-purple-500 font-semibold   " href="">Freepik</a></p>
                    <Link to='/birinc'></Link>
                    <div className="w-[221px] text-[#fff] h-[65px] bg-orange-400 rounded-[20px] ml-[10px]  mt-[35px] p-[15px] pl-[30px] text-2xl font-semibold  ">READ MORE</div>

                </div>
                <div>
                    <img className="w-[530px] h-[564px] mt-[-70px]    " src="/smile.png" alt="" />

                </div>
            </div>
        </div>



    )
}

export default Bir