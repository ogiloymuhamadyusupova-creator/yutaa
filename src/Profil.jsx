import { Link } from "react-router-dom"
import { useState } from "react"
function Profil() {

    const [miss, setmiss] = useState(false)
    const [kiss, setkiss] = useState(false)
    const [bmw, setbmw] = useState(false)



    return (

        <div>
            <nav className="fixed  flex w-[100%] h-[80px] pl-[50px] gap-[20px] bg-[#fff] border-b-2 p-[10px]    ">
                <Link to='/imtixon'>
                    <img className="w-[60px] h-[60px]   " src="/in.png" alt="" />
                </Link>
                <div className="w-[330px] h-[45px] mt-[5px]  border-[2px] border-gray-400 bg-[#fff] rounded-[20px] flex p-[10px]   ">
                    <img className="mr-[10px]" width="30" height="10" src="https://img.icons8.com/ios/50/search--v1.png" alt="search--v1" />
                    <input type="text" placeholder="Search" />
                </div>
                <div className="flex text-[13px] text-center gap-[25px] font-semibold ml-[100px]    ">
                    <Link to='/imtixon'>
                        <div>
                            <img className="ml-[10px]   " width="30" height="30" src="https://img.icons8.com/ios/50/home--v1.png" alt="home--v1" />
                            <h2>Home</h2>
                        </div>
                    </Link>

                    <div>
                        <img className="ml-[25px]   " width="30" height="30" src="https://img.icons8.com/ios/50/share_2.png" alt="share_2" />            <h2>My Network</h2>
                    </div>
                    <Link to='/job'>
                      <div>
                        <img className="ml-[7px]   " width="30" height="30" src="https://img.icons8.com/ios/50/shopping-bag--v1.png" alt="shopping-bag--v1" />
                        <h2>Jobs</h2>
                    </div>
                    </Link>
                  
                    <div>
                        <img className="ml-[15px]   " width="30" height="30" src="https://img.icons8.com/ios/50/sms.png" alt="sms" />
                        <h2>Massaging</h2>
                    </div>
                    <div>
                        <img className="ml-[20px]   " width="30" height="30" src="https://img.icons8.com/ios/50/add-reminder.png" alt="add-reminder" />
                        <h2>Notifications</h2>
                    </div>
                    <div onClick={() => setkiss(!kiss)}>
                        <img className="w-[40px] h-[40px] rounded-full     " src="/naruto.jpg" alt="" />
                        <h2>Me</h2>
                    </div>
                    <h2 className="text-6xl mt-[-5px] text-gray-600    ">|</h2>
                   <div  onClick={() => setbmw(!bmw)}>
                        <img className="ml-[20px]  " width="30" height="30" src="https://img.icons8.com/ios/50/add-reminder.png" alt="add-reminder" />
                        <h2>For Bussines</h2>
                    </div>
                    <div>
                        <img className="ml-[35px]  " width="30" height="30" src="https://img.icons8.com/ios/50/FD7E14/hbo-max.png" alt="hbo-max" />
                        <h2 className="text-[13px]  ">Pro Premium For €0</h2>
                    </div>
                </div>
            </nav>







            <div className="bg-gray-100  flex gap-[60px] w-[100%] h-[1500px] p-[30px] pl-[150px] pt-[120px] ">

                <div className=" det w-[760px] h-[700px] bg-[#fff] rounded-[20px] t           ">
                    <div className="lol w-[760px] h-[170px] rounded-tl-[20px]  z-1  rounded-tr-[20px]     "></div>
                    <img className="w-[230px] h-[230px] rounded-full  border-[7px] border-[#fff] absolute z-2 top-[150px] ml-[50px]    " src="/naruto.jpg" alt="" />
                    <div className="w-[200px] absolute  h-[40px] font-bold rounded-[20px] p-[7px] pl-[20px] mt-[-150px] ml-[530px] bg-orange-200 text-[#000]     "> <h2>Enhance cove image</h2></div>
                    <div className="ml-[20px]">
                        <div className="flex">
                            <h2 className="font-bold  text-3xl mt-[100px] text-gray-700   ">Izumaki Naruto</h2>
                            <div className="flex mt-[80px] ml-[230px] gap-[20px]   ">
                                <img className="w-[60px] h-[70px] mt  " src="/naruto company.jpg" alt="" />
                                <h2 className="text-[18px] text-gray-700 font-bold mt-[10px]    ">Naruto Company</h2>
                            </div>
                        </div>
                        <p className="font-bold mt-[-15px]  text-3xl ">_ _</p>
                        <div className="w-[400px] p-[10px] h-[150px] mt-[20px] rounded-[20px] bg-blue-100     ">
                            <h2 className=" font-bold text-lg       ">Naruto you aren't varified yet <span className="ml-[90px]">X</span></h2>
                            <p className="    ">Lorem lam ma noil dolor 100% sit, amet   elit.</p>
                            <div className="ml-[0px] hover:bg-[#000] hover:text-[#fff] w-[150px] h-[40px] border-2 border-[#000] rounded-[20px] mt-[18px] font-semibold p-[5px] pl-[15px]    "> <h2>+ Verify Now</h2></div>
                        </div>
                        <p className="text-gray-500 font-semibold text-xl mt-[10px]    ">Tayjutsu, Ninjutsu. <span className="text-blue-500     ">Contact us</span></p>
                        <div className="flex gap-[px] mt-[20px]    ">
                            <div className="ml-[10px] w-[100px] bg-blue-400 text-[#fff] h-[40px] hover:bg-[#fff] hover:border-2 hover:border-blue-400 rounded-[20px] mt-[-5px] hover:text-blue-400 font-semibold p-[6px] pl-[17px]    "> <h2>Open to</h2></div>

                            <div className="ml-[10px] w-[130px] h-[40px] border-2 border-blue-400 rounded-[20px] mt-[-5px] text-blue-400 font-semibold p-[5px] pl-[15px] hover:bg-blue-400 hover:text-[#fff]    "> <h2>Add Section</h2></div>

                            <div className="ml-[10px] w-[140px] h-[40px] border-2 border-blue-400 rounded-[20px] mt-[-5px] text-blue-400 font-semibold p-[5px] pl-[15px]  hover:bg-blue-400 hover:text-[#fff]    "> <h2>Enhance Profile</h2></div>

                            <div className="ml-[10px] w-[40px] h-[40px] hover:text-[#ffff] hover:bg-[#000] border-2 border-[#000] rounded-[20px] mt-[-5px] text-[#000] font-bold pt-[3px] pl-[13px]    "> <h2>...</h2></div>
                        </div>


                    </div>

                </div>
                <div>
                    <div className=" w-[350px] p-[20px] h-[250px] det rounded-[20px]      ">
                        <h2 className="font-bold text-xl   ">Profile Language <span className="ml-[100px]    ">🖋️</span></h2>
                        <p className=" text-gray-400 font-bold mt-[15px]    ">English</p>
                        <h2 className="font-bold text-xl mt-[40px]   ">Public Profile & URL <span className="ml-[70px]    ">🖋️</span></h2>
                        <p className=" text-gray-400 font-bold mt-[15px]    ">www_/linke.com/naruto <br />uzumaki-b118a20010</p>
                    </div>
                    <img className=" mt-[20px] det rounded-[20px] w-[350px] h-[350px] mt  " src="/naruto company.jpg" alt="" />

                </div>





{bmw && (
 <div className=" fixed flex p-[10px]   w-[670px] h-[600px] det rounded-[20px]  top-[90px] right-[340px] bg-[#fff]    ">
                    <div className=" p-[30px] border-r-2">
                        <h2 className="text-2xl font-bold    ">My Apps </h2>


                        <div className="flex gap-[20px] mt-[20px]">
                            <img src="/Skrinshot 2026-07-30 180756.png" alt="" />
                            <h2 className=" mt-[15px] text-xl font-semibold    ">Sell</h2>
                        </div>


                        <div className="flex gap-[20px] mt-[20px]">
                            <img src="/Skrinshot 2026-07-30 180808.png" alt="" />
                            <h2 className=" mt-[15px] text-xl font-semibold    ">Groups</h2>
                        </div>


                        <div className="flex gap-[20px] ml-[-10px] mt-[20px]">
                            <img src="/Skrinshot 2026-07-30 180820.png" alt="" />
                            <h2 className=" mt-[15px] text-xl font-semibold    ">Manage Billing</h2>
                        </div>

                        <h2 className="text-2xl mt-[10px] text-gray-500    ">Talent </h2>

                        <div className="flex gap-[20px] ml-[-10px] mt-[20px]">
                            <img src="/Skrinshot 2026-07-30 180827.png" alt="" />
                            <h2 className=" mt-[15px] text-xl font-semibold    ">Hire with AI</h2>
                        </div>


                        <div className="flex gap-[20px] mt-[20px]">
                            <img src="/Skrinshot 2026-07-30 180832.png" alt="" />
                            <h2 className=" mt-[15px] text-xl font-semibold    ">Talent insights</h2>
                        </div>


                    </div>
                    <div className="p-[30px] border-r-2">
                        <h2 className="text-2xl font-bold    ">Explore more for business </h2>
                        <p className="font-semibold mt-[20px]">Lorem ipsum dolor sit <br /> <span className="text-gray-400 font-thin   "> Met consectetur adipisicing.</span> </p>
                        <p className="font-semibold mt-[20px]">Lorem ipsum dolor sit <br /> <span className="text-gray-400 font-thin   "> Met consectetur adipisicing.</span> </p>
                        <p className="font-semibold mt-[20px]">jus every bodu like follow <br /> <span className="text-gray-400 font-thin   "> Met consectetur adipisicing.</span> </p>
                        <p className="font-semibold mt-[20px]">the companys energy like were <br /> <span className="text-gray-400 font-thin   "> Met consectetur adipisicing.</span> </p>
                        <p className="font-semibold mt-[20px] border-b-2 pb-[20px]">Learn whith linkled  <br /> <span className="text-gray-400 font-thin   "> Met consectetur adipisicing.</span> </p>
                        <h2 className="font-bold text-xl text-gray-500 mt-[100px]">Create a Company page +</h2>

                    </div>

                </div>
)}
      


{kiss && (
 <div className=" fixed  w-[300px] h-[480px] p-[10px]  rounded-[20px] det  right-[500px] top-[80px] bg-[#fff] " >
                    <div className="flex gap-[10px]   ">
                        <img className="w-[40px] h-[40px] rounded-full     " src="/naruto.jpg" alt="" />
                        <h2 className="font-bold text-xl mt-[5px]   ">Uzumaki Naruto <br />  <p className="mt-[-10px]   ">_ _</p></h2>

                    </div>
                    <div className="flex gap-[10px]">
                        <div className="w-[130px] rounded-[20px] ml-[0px] m-[10px] text-blue-500 font-bold p-[4px] pl-[15px] h-[35px] border-2 border-blue-500 hover:bg-blue-500 hover:text-[#fff]   "><h2>View profile</h2></div>
                        <div className="w-[130px] bg-blue-500 rounded-[20px] text-[#fff] ml-[0px] m-[10px]  font-bold p-[4px] pl-[15px] h-[35px]  hover:border-2 border-blue-500 hover:bg-[#fff] hover:text-blue-500   "><h2>Verify now</h2></div>
                    </div>

                    <div className="border-t-2 border-b-2 mt-[15px]   ">
                        <h2 className=" font-bold text-xl  ">Account</h2>
                        <div className="flex gap-[10px] mt-[10px] ">
                            <img className=" " width="40" height="40" src="https://img.icons8.com/ios/50/FD7E14/hbo-max.png" alt="hbo-max" />
                            <h2 className=" mt-[5px] ">Pro Premium For €0</h2>
                        </div>
                        <p className=" text-gray-500 leading-8 text-[17px]  ">Settings & Privasy <br />Help <br />Language</p>
                    </div>
                      <div className=" border-b-2 mt-[15px]   ">
                        <h2 className=" font-bold text-xl  ">Manage</h2>
                      
                        <p className=" text-gray-500 leading-8 text-[17px]  ">Post & Privasy <br />Job posting account <br />Sign out</p>
                    </div>

                </div>
)}
  {miss && (
                    <div className=" fixed w-[300px] h-[520px] p-[10px]  rounded-[20px] det  right-[30px] bottom-[60px] bg-[#fff]     ">
                        <div className=" flex gap-[14px] w-[300px] p-[5px]  h-[50px] border-b-2 border-gray-300   rounded-tl-[20px] rounded-tr-[20px]     ">
                            <div>
                                <img className="w-[40px] h-[40px] rounded-full     " src="/naruto.jpg" alt="" />

                            </div>
                            <h2 className="font-semibold text-[14px] mt-[10px]    ">Messaging </h2>
                            <img className="w-[20px] h-[20px] ml-[40px] mt-[10px]    " width="30" height="20" src="https://img.icons8.com/ios-glyphs/30/1A1A1A/more.png" alt="more" />
                            <img className="w-[20px] h-[20px]  mt-[10px]      " width="20" height="20" src="https://img.icons8.com/material-outlined/24/1A1A1A/inscription.png" alt="inscription" />
                            <img className="w-[20px] h-[20px]   mt-[10px]     " width="20" height="10" src="https://img.icons8.com/ios-glyphs/30/1A1A1A/collapse-arrow.png" alt="collapse-arrow" />
                        </div>
                        <div className="w-[270px] h-[35px] mt-[10px]  bg-blue-100 rounded-[15px] flex p-[10px]   ">
                            <img className="mr-[10px] w-[20px] h-[20px]    " width="30" height="10" src="https://img.icons8.com/ios/50/search--v1.png" alt="search--v1" />
                            <input className="bg-blue-100" type="text" placeholder="Search messages" />
                        </div>

                        <div className="flex gap-[20px] border-b-2   ">
                            <div>
                                <h2 className=" mb-[15px] mt-[10px] ml-[30px] text-green-600 font-semibold text-lg   ">Focused</h2>
                                <div className="w-[150px] h-[3px] bg-green-600   "></div>
                            </div>
                            <h2 className=" mt-[10px] text-gray-500 font-semibold text-lg   " >Others</h2>
                        </div>
                        <div className=" text-center  ">
                            <img className="w-[200px] ml-[25px] mt-[10px]    " src="/Skrinshot 2026-07-30 162513.png" alt="" />
                            <h2 className=" text-2xl font-semibold  ">No messages yet</h2>
                            <p className="text-xs">Lorem ipsum dolor sit amet, consectetur <br /> adipisicing elit. Magnam?</p>
                            <div className="w-[130px] rounded-[20px] ml-[70px] m-[10px] p-[2px] h-[35px] border-2 border-gray-500 hover:bg-[#000] hover:text-[#fff]   "><h2>Send a message</h2></div>
                        </div>





                    </div>
                )}

                <div onClick={() => setmiss(!miss)}  className=" flex gap-[14px] det w-[300px] p-[5px]  h-[50px] bg-[#fff]  right-[30px] bottom-[1px]  fixed rounded-tl-[20px] rounded-tr-[20px]     ">
                    <div>
                        <img className="w-[40px] h-[40px] rounded-full     " src="/naruto.jpg" alt="" />
                        <h2>Me</h2>
                    </div>
                    <h2 className="font-semibold text-[14px] mt-[10px]    ">Messaging </h2>
                    <img className="w-[20px] h-[20px] ml-[40px] mt-[10px]    " width="30" height="20" src="https://img.icons8.com/ios-glyphs/30/1A1A1A/more.png" alt="more" />
                    <img className="w-[20px] h-[20px]  mt-[10px]      " width="20" height="20" src="https://img.icons8.com/material-outlined/24/1A1A1A/inscription.png" alt="inscription" />
                    <img className="w-[20px] h-[20px]   mt-[10px]     " width="20" height="10" src="https://img.icons8.com/ios-glyphs/30/1A1A1A/collapse-arrow.png" alt="collapse-arrow" />
                </div>
            </div>


        </div>
    )
}

export default Profil