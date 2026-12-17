import { useState } from "react"
import { Link } from "react-router-dom"
function Music() {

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

            <div className=" flex fixed w-[1635px] gap-[20px] mt-[75px] ml-[70px] h-[56px] bg-[#fff]  p-[10px] pl-[50px]   ">
                <Link to='/menu'>
                    <div className="w-[45px] h-[38px] p-[8px] pl-[10px] bg-gray-100  text-[#000] rounded-[10px] font-semibold hover:bg-[#000] hover:text-[#fff]     "> All </div>
                </Link>

                <div className="w-[65px] h-[38px] p-[8px] pl-[10px] bg-[#000]  text-[#fff] rounded-[10px] font-semibold   "> Music </div>

                <Link to='/fase'>
                    <div className="w-[100px] h-[38px] p-[7px] pl-[14px] bg-gray-100  text-[#000] rounded-[10px] font-semibold hover:bg-[#000] hover:text-[#fff]   "> Face care </div>
                </Link>
                <div className="w-[110px] h-[38px] p-[7px] pl-[15px] bg-gray-100  text-[#000] rounded-[10px] font-semibold hover:bg-[#000] hover:text-[#fff]   "> Now on air </div>
                <div className="w-[50px] h-[38px] p-[7px] pl-[10px] bg-gray-100  text-[#000] rounded-[10px] font-semibold hover:bg-[#000] hover:text-[#fff]   "> Rap </div>
                <div className="w-[170px] h-[38px] p-[7px] pl-[15px] bg-gray-100  text-[#000] rounded-[10px] font-semibold hover:bg-[#000] hover:text-[#fff]   "> Recently published </div>
                <div className="w-[75px] h-[38px] p-[8px] pl-[10px] bg-gray-100  text-[#000] rounded-[10px] font-semibold hover:bg-[#000] hover:text-[#fff]   "> Viewed </div>
            </div>
            <div className="w-[1368px] ml-[200px] pt-[150px] h-[356px] flex">
                <Link to='/youtube'>
                    <div className="w-[456px] h-[356px]">

                        <iframe className="w-[456px] object-cover h-[256px] rounded-[10px]" width="1059" height="595" src="https://www.youtube.com/embed/8F2s8ivKXNY?list=RD8F2s8ivKXNY" title="Oliver Tree - Life Goes On [Music Video]" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>





                        <div className="w-[456px] h-[44px] flex">
                            <div className="w-[295px] h-[44px]">
                                <h1 className="text-[16px] font-bold mt-[10px]">
                                    Miks- Fly Project - Toca Toca (Lyrics)
                                </h1>
                                <h1 className="text-[14px] text-[#606060] font-medium">Fly Project, Shakira, Sean Paul va boshqalar</h1>
                            </div>
                            <img className="w-[20px] h-[20px] mt-[15px] ml-[140px]" width="48" height="48" src="https://img.icons8.com/fluency-systems-filled/48/1A1A1A/ellipsis.png" alt="ellipsis" />
                        </div>
                    </div>
                </Link>

                <div className="w-[456px] ml-[15px] h-[356px]">
                    <iframe className="w-[456px] object-cover h-[256px] rounded-[10px]" width="560" height="315" src="https://www.youtube.com/embed/Y9B1DCjf6mg?si=zLz_jTzGmSiCIHVT&amp;start=70" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>




                    <div className="w-[456px] h-[44px] flex">
                        <img className="w-[40px] h-[40px] rounded-[50px] object-cover mt-[10px] " src="https://yt3.ggpht.com/AEP2fk2CroNg4NPyiuf9nForuh3lYPW3djpjixA-zbDIED-rCQ5PGNQebjk9lz5HOaZjte95mg=s68-c-k-c0x00ffffff-no-rj" alt="" />
                        <div className="w-[295px] ml-[10px] h-[44px]">
                            <h1 className="text-[16px] font-bold mt-[10px]">
                                Miks- Fly Project - Toca Toca (Lyrics)
                            </h1>
                            <h1 className="text-[14px] text-[#606060] font-medium">Fly Project, Shakira, Sean Paul va boshqalar</h1>
                        </div>
                        <img className="w-[20px] h-[20px] mt-[15px] ml-[140px]" width="48" height="48" src="https://img.icons8.com/fluency-systems-filled/48/1A1A1A/ellipsis.png" alt="ellipsis" />
                    </div>
                </div>
                <div className="w-[456px] ml-[15px] h-[356px]">



                    <iframe className="w-[456px] object-cover h-[256px] rounded-[10px]" width="1059" height="595" src="https://www.youtube.com/embed/3DcoC8p9az8?list=RD3DcoC8p9az8" title="Dua Lipa - Training Season (Live from the Royal Albert Hall) [Official Performance Video]" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

                    <div className="w-[456px] h-[44px] flex">
                        <div className="w-[295px] h-[44px]">
                            <h1 className="text-[16px] font-bold mt-[10px]">
                                Miks- Fly Project - Toca Toca (Lyrics)
                            </h1>
                            <h1 className="text-[14px] text-[#606060] font-medium">Fly Project, Shakira, <br /> Sean Paul va boshqalar</h1>
                        </div>
                        <img className="w-[20px] h-[20px] mt-[15px] ml-[140px]" width="48" height="48" src="https://img.icons8.com/fluency-systems-filled/48/1A1A1A/ellipsis.png" alt="ellipsis" />
                    </div>
                </div>

            </div>














            <div className="w-[1368px] ml-[180px] mt-[180px] h-[356px] flex">
                <div className="w-[456px] h-[356px]">


                    <iframe className="w-[456px] object-cover h-[256px] rounded-[10px]" width="1059" height="595" src="https://www.youtube.com/embed/WXwgZL4zx9o?list=RDWXwgZL4zx9o" title="Alexander Rybak - Fairytale (LIVE) | Norway 🇳🇴 | Grand Final | Winner of Eurovision 2009" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

                    <div className="w-[456px] h-[44px] flex">
                        <div className="w-[295px] h-[44px]">
                            <h1 className="text-[16px] font-bold mt-[10px]">
                                Miks- Fly Project - Toca Toca (Lyrics)
                            </h1>
                            <h1 className="text-[14px] text-[#606060] font-medium">Fly Project, Shakira, Sean Paul va boshqalar</h1>
                        </div>
                        <img className="w-[20px] h-[20px] mt-[15px] ml-[140px]" width="48" height="48" src="https://img.icons8.com/fluency-systems-filled/48/1A1A1A/ellipsis.png" alt="ellipsis" />
                    </div>
                </div>
                <div className="w-[456px] ml-[15px] h-[356px]">


                    <iframe className="w-[456px] object-cover h-[256px] rounded-[10px]" width="1059" height="597" src="https://www.youtube.com/embed/CtiZnmN-0as?list=RDCtiZnmN-0as" title="LANA DEL REY | Hit Playlist of The Year" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

                    <div className="w-[456px] h-[44px] flex">
                        <img className="w-[40px] h-[40px] rounded-[50px] object-cover mt-[10px] " src="https://yt3.ggpht.com/AEP2fk2CroNg4NPyiuf9nForuh3lYPW3djpjixA-zbDIED-rCQ5PGNQebjk9lz5HOaZjte95mg=s68-c-k-c0x00ffffff-no-rj" alt="" />
                        <div className="w-[295px] ml-[10px] h-[44px]">
                            <h1 className="text-[16px] font-bold mt-[10px]">
                                Miks- Fly Project - Toca Toca (Lyrics)
                            </h1>
                            <h1 className="text-[14px] text-[#606060] font-medium">Fly Project, Shakira, Sean Paul va boshqalar</h1>
                        </div>
                        <img className="w-[20px] h-[20px] mt-[15px] ml-[140px]" width="48" height="48" src="https://img.icons8.com/fluency-systems-filled/48/1A1A1A/ellipsis.png" alt="ellipsis" />
                    </div>
                </div>
                <div className="w-[456px] ml-[15px] h-[356px]">




                    <iframe className="w-[456px] object-cover h-[256px] rounded-[10px]" width="1059" height="595" src="https://www.youtube.com/embed/Y9B1DCjf6mg?list=RDY9B1DCjf6mg" title="[Playlist]Lana del rey" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

                    <div className="w-[456px] h-[44px] flex">
                        <div className="w-[295px] h-[44px]">
                            [23.07.2026 10:56] MoonLily: <h1 className="text-[16px] font-bold mt-[10px]">
                                Miks- Fly Project - Toca Toca (Lyrics)
                            </h1>
                            <h1 className="text-[14px] text-[#606060] font-medium">Fly Project, Shakira, <br /> Sean Paul va boshqalar</h1>
                        </div>
                        <img className="w-[20px] h-[20px] mt-[15px] ml-[140px]" width="48" height="48" src="https://img.icons8.com/fluency-systems-filled/48/1A1A1A/ellipsis.png" alt="ellipsis" />
                    </div>
                </div>

            </div>





            <div className=" mt-[-1250px]   ">



                {
                    wi ? (
                        <div className="  w-[300px] fixed h-[740px]  text-gray-700 p-[30px] bg-[#fff]    ">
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

export default Music