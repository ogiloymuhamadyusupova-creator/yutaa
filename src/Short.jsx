import { useState } from "react"
import { Link } from "react-router-dom"
function Short() {



    const [chiv, setChiv] = useState(false)
    const [hi, setHi] = useState(false)
    const [fi, setFi] = useState(false)
    const [wi, setwi] = useState(false)



    return (
        <div>
            <nav className=" fixed mt-[1-0px]  bg-[#fff] w-[100%] h-[76px] flex p-[16px] gap-[20px]   ">
                <img onClick={() => setwi(!wi)} width="30" height="20" src="https://img.icons8.com/ios-filled/50/menu--v6.png" alt="menu--v6" />
                <Link to='/menu'>
                    <img className="w-[140px] h-[100px] mt-[-30px]    " src="/yoitube.png" alt="" />
                </Link>



                <div className="flex w-[540px]  h-[45px] ml-[250px] items-center  bg-[#fff]  border-2 border-gray-400 rounded-l-[20px]  ">
                    <input className=" saw rounded-l-[20px] border-gray-500    pl-[10px]  w-[536px] pt-[-5px] h-[40px] bg-[#fff]      " type="text" placeholder="Qidiruv...." />

                </div>
                <div className=" w-[80px] h-[45px] rounded-r-[20px] mt-[px] ml-[-22px] p-[5px] pl-[20px]  border-2 border-gray-400   "><img width="30" height="10" src="https://img.icons8.com/ios-filled/50/search--v1.png" alt="search--v1" /></div>


                <div onClick={() => setChiv(true)} className="w-[50px] h-[50px] p-[9px] rounded-full bg-gray-200   "><img width="30" height="30" src="https://img.icons8.com/fluency-systems-regular/48/microphone--v1.png" alt="microphone--v1" /></div>



                <img onClick={() => setFi(true)} className="ml-[300px] w-[50px] h-[50px] p-[10px] rounded-full bg-[#fff]     " width="24" height="20" src="https://img.icons8.com/material-rounded/24/menu-2.png" alt="menu-2" />

                <div onClick={() => setHi(true)} className="w-[50px] h-[50px] p-[9px] rounded-full font-semibold text-xl bg-gray-200 text-red-500 ">ME</div>


            </nav>
            <div className="w-[72px] h-[393px] fixed p-[4px] bg-[#fff] mt-[70px]   ">
                <img className="w-[50px] mb-[20px] mt-[20px] " src="/Skrinshot 2026-07-22 174711.png" alt="" />
                <img className="w-[55px]  mb-[20px]    " src="/Skrinshot 2026-07-22 174718.png" alt="" />
                <img className="w-[75px]  mb-[20px]    " src="/Skrinshot 2026-07-22 174726.png" alt="" />
                <img className="w-[60px]   " src="/Skrinshot 2026-07-22 174732.png" alt="" />
            </div>


            <div className="flex  p-[10px]   w-[1368px] h-[556px]   ">


                <div className=" flex gap-[20px] ml-[100px] mt-[580px]  ">
                    <img className="rounded-full w-[50px] h-[50px]  mt-[-15px]   " src="/unnamed copy.jpg" alt="" />
                    <div className="flex">
                        <h2 className="font-semibold ml-[8px] mb-[20px]   ">
                            @7clouds Chill  Mooon  <br />
                        </h2>
                        <div className="w-[128px] h-[40px] bg-gray-800  rounded-[20px] text-[#fff] font-semibold ml-[30px]  p-[5px] pl-[30px]  ">subscribe</div>

                    </div>
                    <span className="ml-[-400px] mt-[50px] text-[20px] font-bold ">Lana Del Rey before and after #lanadelrey.. <br /> <p className="font-semibold text-gray-500 text-[15px] mt-[10px] bg-gray-200 rounded-[20px]    ">Lorem ipsum dolor sit amet consectetur,  nihil 😞😰 facilis maxime possimus.</p></span>

                </div>

                <iframe className="w-[267px] mt-[90px] ml-[97px] h-[401px] rounded-[10px] w-[385px] h-[630px]    " src="https://www.youtube.com/embed/90zXuakd1z4" title="Them and their random dances💃 #bts #V #jungkook #jhope #dance #fyp #shorts" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                <div className=" mt-[290px]  ml-[20px]    ">
                    <div className="p-[7px] mb-[10px]   w-[48px] h-[48px] rounded-full bg-gray-200   " >
                        <img width="35" height="35" src="https://img.icons8.com/ios/50/hearts--v1.png" alt="hearts--v1" />

                    </div>
                    <h2 className="mb-[15px]    ">157 view</h2>
                    <div className="p-[7px] mb-[10px] w-[48px] h-[48px] rounded-full bg-gray-200   " >
                        <img width="35" height="35" src="https://img.icons8.com/ios/50/sms.png" alt="sms" />

                    </div>
                    <h2 className="mb-[10px] ml-[10px]    ">597</h2>
                    <div className="p-[5px] w-[48px] h-[48px] rounded-full bg-gray-200   " >
                        <img width="35" height="35" src="https://img.icons8.com/ios/50/forward-arrow.png" alt="forward-arrow" />

                    </div>
                    <h2 className="mb-[15px]    ">Share</h2>
                    <div className=" p-[7px] w-[48px] h-[48px] rounded-full bg-gray-200   " >
                        <img width="35" height="35" src="https://img.icons8.com/ios/50/plus--v1.png" alt="plus--v1" />

                    </div>
                    <h2 className="mb-[15px]    ">Remix</h2>
                    <div className="w-[53px] mt-[30px] h-[53px] rounded-[10px] bg-red-600   " >

                    </div>




                </div>

            </div>

            <div className="flex  pt-[10px] mt-[200px]  w-[1368px] h-[556px]   ">

                <div></div>
                <div className=" flex gap-[20px] ml-[100px] mt-[580px]  ">
                    <img className="rounded-full w-[50px] h-[50px]  mt-[-15px]   " src="/unnamed copy.jpg" alt="" />
                    <div className="flex">
                        <h2 className="font-semibold ml-[8px] mb-[20px]   ">
                            @7clouds Chill  Mooon  <br />
                        </h2>
                        <div className="w-[128px] h-[40px] bg-gray-800  rounded-[20px] text-[#fff] font-semibold ml-[30px]  p-[5px] pl-[30px]  ">subscribe</div>

                    </div>
                    <span className="ml-[-400px] mt-[50px] text-[20px] font-bold ">Lana Del Rey before and after #lanadelrey.. <br /> <p className="font-semibold text-gray-500 text-[15px] mt-[10px] bg-gray-200 rounded-[20px]    ">Lorem ipsum dolor sit amet consectetur,  nihil 😞😰 facilis maxime possimus.</p></span>

                </div>

                <iframe className="w-[267px] mt-[90px] ml-[97px] h-[401px] rounded-[10px] w-[385px] h-[630px]    " src="https://www.youtube.com/embed/90zXuakd1z4" title="Them and their random dances💃 #bts #V #jungkook #jhope #dance #fyp #shorts" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                <div className=" mt-[290px]  ml-[20px]    ">
                    <div className="p-[7px] mb-[10px]   w-[48px] h-[48px] rounded-full bg-gray-200   " >
                        <img width="35" height="35" src="https://img.icons8.com/ios/50/hearts--v1.png" alt="hearts--v1" />

                    </div>
                    <h2 className="mb-[15px]    ">157 view</h2>
                    <div className="p-[7px] mb-[10px] w-[48px] h-[48px] rounded-full bg-gray-200   " >
                        <img width="35" height="35" src="https://img.icons8.com/ios/50/sms.png" alt="sms" />

                    </div>
                    <h2 className="mb-[10px] ml-[10px]    ">597</h2>
                    <div className="p-[5px] w-[48px] h-[48px] rounded-full bg-gray-200   " >
                        <img width="35" height="35" src="https://img.icons8.com/ios/50/forward-arrow.png" alt="forward-arrow" />

                    </div>
                    <h2 className="mb-[15px]    ">Share</h2>
                    <div className=" p-[7px] w-[48px] h-[48px] rounded-full bg-gray-200   " >
                        <img width="35" height="35" src="https://img.icons8.com/ios/50/plus--v1.png" alt="plus--v1" />

                    </div>
                    <h2 className="mb-[15px]    ">Remix</h2>
                    <div className="w-[53px] mt-[30px] h-[53px] rounded-[10px] bg-red-600   " >

                    </div>

                </div>


            </div>
            <div className="flex  pt-[0px] w-[1368px] mt-[200px] h-[556px]  ">

                <div></div>
                <div className=" flex gap-[20px] ml-[100px] mt-[580px]  ">
                    <img className="rounded-full w-[50px] h-[50px]  mt-[-15px]   " src="/unnamed copy.jpg" alt="" />
                    <div className="flex">
                        <h2 className="font-semibold ml-[8px] mb-[20px]   ">
                            @7clouds Chill  Mooon  <br />
                        </h2>
                        <div className="w-[128px] h-[40px] bg-gray-800  rounded-[20px] text-[#fff] font-semibold ml-[30px]  p-[5px] pl-[30px]  ">subscribe</div>

                    </div>
                    <span className="ml-[-400px] mt-[50px] text-[20px] font-bold ">Lana Del Rey before and after #lanadelrey.. <br /> <p className="font-semibold text-gray-500 text-[15px] mt-[10px] bg-gray-200 rounded-[20px]    ">Lorem ipsum dolor sit amet consectetur,  nihil 😞😰 facilis maxime possimus.</p></span>

                </div>

                <iframe className="w-[267px] mt-[90px] ml-[97px] h-[401px] rounded-[10px] w-[385px] h-[630px]    " src="https://www.youtube.com/embed/90zXuakd1z4" title="Them and their random dances💃 #bts #V #jungkook #jhope #dance #fyp #shorts" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                <div className=" mt-[290px]  ml-[20px]    ">
                    <div className="p-[7px] mb-[10px]   w-[48px] h-[48px] rounded-full bg-gray-200   " >
                        <img width="35" height="35" src="https://img.icons8.com/ios/50/hearts--v1.png" alt="hearts--v1" />

                    </div>
                    <h2 className="mb-[15px]    ">157 view</h2>
                    <div className="p-[7px] mb-[10px] w-[48px] h-[48px] rounded-full bg-gray-200   " >
                        <img width="35" height="35" src="https://img.icons8.com/ios/50/sms.png" alt="sms" />

                    </div>
                    <h2 className="mb-[10px] ml-[10px]    ">597</h2>
                    <div className="p-[5px] w-[48px] h-[48px] rounded-full bg-gray-200   " >
                        <img width="35" height="35" src="https://img.icons8.com/ios/50/forward-arrow.png" alt="forward-arrow" />

                    </div>
                    <h2 className="mb-[15px]    ">Share</h2>
                    <div className=" p-[7px] w-[48px] h-[48px] rounded-full bg-gray-200   " >
                        <img width="35" height="35" src="https://img.icons8.com/ios/50/plus--v1.png" alt="plus--v1" />

                    </div>
                    <h2 className="mb-[15px]    ">Remix</h2>
                    <div className="w-[53px] mt-[30px] h-[53px] rounded-[10px] bg-red-600   " >

                    </div>

                </div>


            </div>
            <div className="flex  pt-[0px] mt-[200px] mb-[100px] w-[1368px] h-[556px]  ">

                <div></div>
                <div className=" flex gap-[20px] ml-[100px] mt-[580px]  ">
                    <img className="rounded-full w-[50px] h-[50px]  mt-[-15px]   " src="/unnamed copy.jpg" alt="" />
                    <div className="flex">
                        <h2 className="font-semibold ml-[8px] mb-[20px]   ">
                            @7clouds Chill  Mooon  <br />
                        </h2>
                        <div className="w-[128px] h-[40px] bg-gray-800  rounded-[20px] text-[#fff] font-semibold ml-[30px]  p-[5px] pl-[30px]  ">subscribe</div>

                    </div>
                    <span className="ml-[-400px] mt-[50px] text-[20px] font-bold ">Lana Del Rey before and after #lanadelrey.. <br /> <p className="font-semibold text-gray-500 text-[15px] mt-[10px] bg-gray-200 rounded-[20px]    ">Lorem ipsum dolor sit amet consectetur,  nihil 😞😰 facilis maxime possimus.</p></span>

                </div>

                <iframe className="w-[267px] mt-[90px] ml-[97px] h-[401px] rounded-[10px] w-[385px] h-[630px]    " src="https://www.youtube.com/embed/90zXuakd1z4" title="Them and their random dances💃 #bts #V #jungkook #jhope #dance #fyp #shorts" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                <div className=" mt-[290px]  ml-[20px]    ">
                    <div className="p-[7px] mb-[10px]   w-[48px] h-[48px] rounded-full bg-gray-200   " >
                        <img width="35" height="35" src="https://img.icons8.com/ios/50/hearts--v1.png" alt="hearts--v1" />

                    </div>
                    <h2 className="mb-[15px]    ">157 view</h2>
                    <div className="p-[7px] mb-[10px] w-[48px] h-[48px] rounded-full bg-gray-200   " >
                        <img width="35" height="35" src="https://img.icons8.com/ios/50/sms.png" alt="sms" />

                    </div>
                    <h2 className="mb-[10px] ml-[10px]    ">597</h2>
                    <div className="p-[5px] w-[48px] h-[48px] rounded-full bg-gray-200   " >
                        <img width="35" height="35" src="https://img.icons8.com/ios/50/forward-arrow.png" alt="forward-arrow" />

                    </div>
                    <h2 className="mb-[15px]    ">Share</h2>
                    <div className=" p-[7px] w-[48px] h-[48px] rounded-full bg-gray-200   " >
                        <img width="35" height="35" src="https://img.icons8.com/ios/50/plus--v1.png" alt="plus--v1" />

                    </div>
                    <h2 className="mb-[15px]    ">Remix</h2>
                    <div className="w-[53px] mt-[30px] h-[53px] rounded-[10px] bg-red-600   " >

                    </div>

                </div>


            </div>







            {
                wi ? (
                    <div className="  w-[300px]  h-[740px]  text-gray-700 p-[30px] bg-[#fff] mt-[-400px]   ">
                        <img src="/Skrinshot 2026-07-22 152629.png" alt="" />
                        <img className="ml-[-7px] mt-[10px] mb-[10px] " src="/Skrinshot 2026-07-22 152717.png" alt="" />

                        <img className="ml-[-10px] mb-[10px] " src="/Skrinshot 2026-07-22 152614.png" alt="" />
                        <img className=" mb-[10px] " src="/Skrinshot 2026-07-22 152641.png" alt="" />
                        <img src="/Skrinshot 2026-07-22 152724 copy.png" alt="" />
                    </div>
                ) : (
                    <div>

                    </div>
                )
            }
            <div className=" mt-[-1250px]   ">





                {
                    chiv && (
                        <div className="  box absolute z-2 w-[560px] ml-[600px] mt-[-650px] h-[400px] mt-[20px] text-gray-700 p-[30px] rounded-[20px] bg-[#fff]    ">
                            <div className="flex gap-[160px]  ">
                                <h2 className=" text-3xl  font-semibold  ">Ruhsat kutilmoqda</h2>
                                <img onClick={() => setChiv(false)} className="mt-[-20px]   " width="70" height="70" src="https://img.icons8.com/ios/50/multiply.png" alt="multiply" />
                            </div>
                            <p className="tetx-xs  mt-[10px]  ">Ovozli qidiruv uchun mikrofondan foydalanishga ruxsat bering</p>
                            <img className="m-[150px] ml-[220px]   " width="50" height="50" src="https://img.icons8.com/fluency-systems-regular/48/microphone--v1.png" alt="microphone--v1" />
                        </div>
                    )
                }
                {
                    fi && (

                        <div onClick={() => setFi(false)} className=" box absolute mt-[-650px] w-[300px] ml-[1200px] h-[420px] text-gray-700 p-[10px] rounded-[20px] bg-[#fff]    ">
                            <img src="/Skrinshot 2026-07-22 130305 copy.png" alt="" />
                        </div>
                    )
                }



                {
                    hi && (

                        <div className=" box w-[300px] absolute ml-[1250px] h-[500px] mt-[-650px] text-gray-700 p-[10px] rounded-[20px] bg-[#fff]    ">
                            <div className="w-[280px] h-[140px] rounded-[15px] bg-blue-100    ">
                                <img onClick={() => setHi(false)} className=" ml-[100px]   " width="70" height="70" src="https://img.icons8.com/bubbles/100/user.png" alt="user" />
                                <div className="w-[130px] h-[40px] p-[8px] pl-[20px] rounded-[10px] bg-blue-300 text-[#fff] ml-[80px] mt-[20px]    ">
                                    darling ohayo
                                </div>
                            </div>
                            <p className="text-2xs leading-8 font-semibold   "> 😁 Lorem ipsum dolor sit, <br />😊 amet consectetur adipisicing elit. <br />😉 Officiis tenetur perspiciatis <br /> 😎 voluptatibus perferendis dolorum <br /> <hr /> 😑 laboriosam assumenda porro  <br /> 🥰 quisquam. Doloremque corrupti est <br /> </p>
                        </div>
                    )
                }

            </div >
        </div >

    )
}
export default Short