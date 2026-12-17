import { useState } from "react"
function Youtube() {

    const [chiv, setChiv] = useState(false)
    // const [chif, setChif] = useState(false)
    const [hi, setHi] = useState(false)
    const [fi, setFi] = useState(false)
   
    const [video, setVideo] = useState(false)
    const [vide, setVide] = useState(false)








    return (
        <div>
            <nav className=" fixed   bg-[#fff] w-[100%] h-[76px] flex p-[16px] gap-[20px]   ">
                <img width="30" height="20" src="https://img.icons8.com/ios-filled/50/menu--v6.png" alt="menu--v6" />
          <Link to='/menu'>
                 <img className="w-[140px] h-[100px] mt-[-30px]    " src="/yoitube.png" alt="" />
                </Link>



                <div className="flex w-[540px]  h-[45px] ml-[250px] items-center  bg-[#fff]  border-2 border-gray-400 rounded-l-[20px]  ">
                    <input className=" saw rounded-l-[20px] border-gray-500    pl-[10px]  w-[536px] pt-[-5px] h-[40px] bg-[#fff]      " type="text" placeholder="Qidiruv...." />

                </div>
                <div className=" w-[80px] h-[45px] rounded-r-[20px] mt-[px] ml-[-22px] p-[5px] pl-[20px]  border-2 border-gray-400   "><img width="30" height="10" src="https://img.icons8.com/ios-filled/50/search--v1.png" alt="search--v1" /></div>


                <div onClick={() => setChiv(true)} className="w-[50px] h-[50px] p-[9px] rounded-full bg-gray-200   "><img width="30" height="30" src="https://img.icons8.com/fluency-systems-regular/48/microphone--v1.png" alt="microphone--v1" /></div>



                <img onClick={() => setFi(true)} className="ml-[200px] w-[50px] h-[50px] p-[10px] rounded-full bg-[#fff]     " width="24" height="20" src="https://img.icons8.com/material-rounded/24/menu-2.png" alt="menu-2" />

                <div onClick={() => setHi(true)} className="w-[50px] h-[50px] p-[9px] rounded-full font-semibold text-xl bg-gray-200 text-red-500 ">ME</div>


            </nav>



            <div className=" pl-[230px] pt-[90px] gap-[30px] flex  " >

                <div className="h-[100%] w-[645px]    ">
                    <div className="absolute   ">
                        <iframe className="rounded-[20px]   " width="640" height="360" src="https://www.youtube.com/embed/GhQxrCrVSyw?list=RDGhQxrCrVSyw" title="Stephen Sanchez - Until I Found You (Lyrics)" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>


                        <h2 className="text-xl font-bold mt-[20px]    ">Stephen Sanchez - Until I Found You (Lyrics)</h2>


                        <div className="flex  mt-[20px]  ">
                            <img className="rounded-full w-[50px] h-[50px]    " src="/channels4_profile.jpg" alt="" />
                            <h2 className="font-semibold ml-[20px]   ">
                                7clouds Chill ✔️ <br /> <span className="text-gray-500  text-xs   ">439 тыс. подписчиков</span>
                            </h2>
                            <div className="w-[128px] h-[40px] bg-gray-800  rounded-[20px] text-[#fff] font-semibold ml-[30px]  p-[5px] pl-[30px]  ">subscribe</div>
                        </div>
                    </div>


                    <div className="flex font-semibold text-[17px] gap-[10px] mt-[490px] ">
                        <div className="flex  gap-[10px] w-[175px] h-[40px] pl-[10px] bg-gray-200 rounded-[20px] p-[5px] mt-[20px]  ">
                            <img width="25" height="25" src="https://img.icons8.com/ios/50/facebook-like--v1.png" alt="facebook-like--v1" />
                            <h2>231 ming.</h2>
                            |
                            <img width="25" height="25" src="https://img.icons8.com/wired/64/thumbs-down.png" alt="thumbs-down" />
                        </div>
                        <div className="flex gap-[20px] w-[130px] h-[40px] pl-[20px] bg-gray-200 rounded-[20px] p-[5px] mt-[20px]  ">
                            <img width="24" height="24" src="https://img.icons8.com/material-rounded/24/share-3.png" alt="share-3" />
                            <h2>share</h2>
                        </div>
                        <div className="flex gap-[20px] w-[130px] h-[40px] pl-[20px] bg-gray-200 rounded-[20px] p-[5px] mt-[20px]  ">
                            <img width="24" height="24" src="https://img.icons8.com/material-rounded/24/share-3.png" alt="share-3" />
                            <h2>save</h2>
                        </div>
                    </div>
                    <div className="w-[616px] h-[650px] bg-[#FFF7F7]  p-[20px] rounded-[20px] mt-[10px]  "><h2 className="font-semibold    ">

                        1,841,835 views Apr 26, 2026 <br /> <span className="text-gray-500"> There is no description for this video.</span>
                    </h2>
                        <div className="flex gap-[10px] mt-[20px] ">
                            <img className="rounded-[15px] w-[164px] h-[164px]    " src="/unnamed.jpg" alt="" />
                            <div>
                                <h2 className="font-semibold   ">Summertime Sadness <br />Lana del rey<img className="ml-[180px] w-[50px] mt-[-50px] h-[50px] p-[10px] rounded-full bg-gray-200     " width="24" height="20" src="https://img.icons8.com/material-rounded/24/menu-2.png" alt="menu-2" /> </h2>
                                <p className="text-xs text-gray-500    ">Nable vibes <br />127 vuies. 3 month a.... </p>
                            </div>
                        </div>
                        <div className=" flex font-semibold pl-[100px] text-xl border-2 border-gray-400 mt-[20px] mb-[20px] rounded-[20px] w-[326px]  h-[36px]   "> <img width="30" height="30" src="https://img.icons8.com/ios/50/musical.png" alt="musical" /> <h2>Musics</h2></div>
                        <h2 className="font-semibold    ">Video transcript <br /> <span className="text-gray-500">
                            Transcripts allow you to quickly find the information you need in a video.
                        </span>
                        </h2>
                        <div className=" flex font-semibold pl-[6px] text-blue-600 text-2xs border-2 border-gray-400 mt-[20px] mb-[20px] rounded-[15px] w-[139px]  h-[36px]   "> <h2>Show video next</h2></div>
                        <div className="flex  mt-[20px]  ">
                            <img className="rounded-full w-[50px] h-[50px]    " src="/unnamed copy.jpg" alt="" />
                            <h2 className="font-semibold ml-[20px]   ">
                                7clouds Chill ✔️ <br /> <span className="text-gray-500  text-xs   ">439 тыс. подписчиков</span>
                            </h2>

                        </div>
                        <img className="w-[500px] mt-[20px] " src="/Skrinshot 2026-07-22 133327.png" alt="" />

                    </div>

                    <div className=" flex gap-[20px]  mt-[20px]  ">
                        <img className="rounded-full w-[50px] h-[50px]    " src="/unnamed copy.jpg" alt="" />
                        <div>
                            <h2 className="font-semibold ml-[18px]   ">
                                @7clouds Chill  Mooonshimmmr 2 month ago  <br />
                            </h2>
                            <span className="ml-[15px] ">its very good music for mee good plalist</span>
                        </div>


                    </div>
                    <div className="flex font-semibold text-[17px] gap-[10px] ml-[60px] mb-[50px] ">
                        <div className="flex  gap-[10px] w-[175px] h-[40px] pl-[10px] rounded-[20px] p-[5px] mt-[20px]  ">
                            <img width="25" height="25" src="https://img.icons8.com/ios/50/facebook-like--v1.png" alt="facebook-like--v1" />
                            <h2>231 ming.</h2>
                            |
                            <img width="23" height="23" src="https://img.icons8.com/wired/64/thumbs-down.png" alt="thumbs-down" />
                        </div>
                        <div className="flex gap-[20px] w-[130px] h-[40px] pl-[20px]  rounded-[20px] p-[5px] mt-[20px]  ">
                            <img width="22" height="22" src="https://img.icons8.com/material-rounded/24/share-3.png" alt="share-3" />
                            <h2>share</h2>
                        </div>

                    </div>
                    <div className=" flex gap-[20px]  mt-[20px]   ">
                        <img className="rounded-full w-[50px] h-[50px]    " src="/unnamed copy.jpg" alt="" />
                        <div>
                            <h2 className="font-semibold ml-[18px]   ">
                                @7clouds Chill  Mooonshimmmr 2 month ago  <br />
                            </h2>
                            <span className="ml-[15px] ">its very good music for mee good plalist</span>
                        </div>


                    </div>
                    <div className="flex font-semibold text-[17px] gap-[10px] ml-[60px] mb-[50px]  ">
                        <div className="flex  gap-[10px] w-[175px] h-[40px] pl-[10px] rounded-[20px] p-[5px] mt-[20px]  ">
                            <img width="25" height="25" src="https://img.icons8.com/ios/50/facebook-like--v1.png" alt="facebook-like--v1" />
                            <h2>231 ming.</h2>
                            |
                            <img width="23" height="23" src="https://img.icons8.com/wired/64/thumbs-down.png" alt="thumbs-down" />
                        </div>
                        <div className="flex gap-[20px] w-[130px] h-[40px] pl-[20px]  rounded-[20px] p-[5px] mt-[20px]  ">
                            <img width="22" height="22" src="https://img.icons8.com/material-rounded/24/share-3.png" alt="share-3" />
                            <h2>share</h2>
                        </div>

                    </div>
                    
                    <div className=" flex gap-[20px]  mt-[20px]  ">
                        <img className="rounded-full w-[50px] h-[50px]    " src="/unnamed copy.jpg" alt="" />
                        <div>
                            <h2 className="font-semibold ml-[18px]   ">
                                @7clouds Chill  Mooonshimmmr 2 month ago  <br />
                            </h2>
                            <span className="ml-[15px] ">its very good music for mee good plalist</span>
                        </div>


                    </div>
                    <div className="flex font-semibold text-[17px] gap-[10px] ml-[60px] mb-[50px]  ">
                        <div className="flex  gap-[10px] w-[175px] h-[40px] pl-[10px] rounded-[20px] p-[5px] mt-[20px]  ">
                            <img width="25" height="25" src="https://img.icons8.com/ios/50/facebook-like--v1.png" alt="facebook-like--v1" />
                            <h2>231 ming.</h2>
                            |
                            <img width="23" height="23" src="https://img.icons8.com/wired/64/thumbs-down.png" alt="thumbs-down" />
                        </div>
                        <div className="flex gap-[20px] w-[130px] h-[40px] pl-[20px]  rounded-[20px] p-[5px] mt-[20px]  ">
                            <img width="22" height="22" src="https://img.icons8.com/material-rounded/24/share-3.png" alt="share-3" />
                            <h2>share</h2>
                        </div>

                    </div>
                    <div className=" flex gap-[20px]  mt-[20px]  ">
                        <img className="rounded-full w-[50px] h-[50px]    " src="/unnamed copy.jpg" alt="" />
                        <div>
                            <h2 className="font-semibold ml-[18px]   ">
                                @7clouds Chill  Mooonshimmmr 2 month ago  <br />
                            </h2>
                            <span className="ml-[15px] ">its very good music for mee good plalist</span>
                        </div>


                    </div>
                    <div className="flex font-semibold text-[17px] gap-[10px] ml-[60px] mb-[50px]  ">
                        <div className="flex  gap-[10px] w-[175px] h-[40px] pl-[10px] rounded-[20px] p-[5px] mt-[20px]  ">
                            <img width="25" height="25" src="https://img.icons8.com/ios/50/facebook-like--v1.png" alt="facebook-like--v1" />
                            <h2>231 ming.</h2>
                            |
                            <img width="23" height="23" src="https://img.icons8.com/wired/64/thumbs-down.png" alt="thumbs-down" />
                        </div>
                        <div className="flex gap-[20px] w-[130px] h-[40px] pl-[20px]  rounded-[20px] p-[5px] mt-[20px]  ">
                            <img width="22" height="22" src="https://img.icons8.com/material-rounded/24/share-3.png" alt="share-3" />
                            <h2>share</h2>
                        </div>

                    </div>


                </div>
                {video && (
                    <div className="absolute">
                        <iframe className="rounded-[20px]" width="640" height="360" src="https://www.youtube.com/embed/DG4Pnskdt64?list=RDDG4Pnskdt64" title="Tame Impala, JENNIE - Dracula (JENNIE Remix) (Lyrics)" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>


                        {/* PASTIDAGI QOSHIMCHALAR (Bular endi o'chib ketmaydi, doim joyida turadi) */}
                        <h2 className="text-xl font-bold mt-[20px]">Stephen Sanchez - Until I Found You (Lyrics)</h2>

                        <div className="flex mt-[20px]">
                            <img className="rounded-full w-[50px] h-[50px]" src="/channels4_profile.jpg" alt="" />
                            <h2 className="font-semibold ml-[20px]">
                                7clouds Chill ✅ <br />
                                <span className="text-gray-500 text-xs">439 тыс. подписчиков</span>
                            </h2>
                            <div className="w-[128px] h-[40px] bg-gray-800 rounded-[20px] text-[#fff] font-semibold ml-[30px] p-[5px] pl-[30px]">
                                subscribe
                            </div>
                        </div>
                    </div>


                )}
                 {vide && (
                    <div className="absolute">
                        <iframe className="rounded-[20px]" width="640" height="360" src="https://www.youtube.com/embed/yY15ASYeTdY?list=RDyY15ASYeTdY" title="Lana Del Rey - Salvatore (Lyrics)" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                      


                        {/* PASTIDAGI QOSHIMCHALAR (Bular endi o'chib ketmaydi, doim joyida turadi) */}
                        <h2 className="text-xl font-bold mt-[20px]">Stephen Sanchez - Until I Found You (Lyrics)</h2>

                        <div className="flex mt-[20px]">
                            <img className="rounded-full w-[50px] h-[50px]" src="/channels4_profile.jpg" alt="" />
                            <h2 className="font-semibold ml-[20px]">
                                7clouds Chill ✅ <br />
                                <span className="text-gray-500 text-xs">439 тыс. подписчиков</span>
                            </h2>
                            <div className="w-[128px] h-[40px] bg-gray-800 rounded-[20px] text-[#fff] font-semibold ml-[30px] p-[5px] pl-[30px]">
                                subscribe
                            </div>
                        </div>
                    </div>


                )}



                {chiv && (
                    <div className="  box absolute z-2 w-[560px] ml-[320px] h-[400px] mt-[20px] text-gray-700 p-[30px] rounded-[20px] bg-[#fff]    ">
                        <div className="flex gap-[160px]  ">
                            <h2 className=" text-3xl  font-semibold  ">Ruhsat kutilmoqda</h2>
                            <img onClick={() => setChiv(false)} className="mt-[-20px]   " width="70" height="70" src="https://img.icons8.com/ios/50/multiply.png" alt="multiply" />
                        </div>
                        <p className="tetx-xs  mt-[10px]  ">Ovozli qidiruv uchun mikrofondan foydalanishga ruxsat bering</p>
                        <img className="m-[150px] ml-[220px]   " width="50" height="50" src="https://img.icons8.com/fluency-systems-regular/48/microphone--v1.png" alt="microphone--v1" />
                    </div>
                )}
                {fi && (

                    <div onClick={() => setFi(false)} className=" box absolute w-[300px] ml-[900px] h-[420px] text-gray-700 p-[10px] rounded-[20px] bg-[#fff]    ">
                        <img src="/Skrinshot 2026-07-22 130305 copy.png" alt="" />
                    </div>
                )}



                {hi && (

                    <div className=" box w-[300px] absolute ml-[950px] h-[500px] text-gray-700 p-[10px] rounded-[20px] bg-[#fff]    ">
                        <div className="w-[280px] h-[140px] rounded-[15px] bg-blue-100    ">
                            <img onClick={() => setHi(false)} className=" ml-[100px]   " width="70" height="70" src="https://img.icons8.com/bubbles/100/user.png" alt="user" />
                            <div className="w-[130px] h-[40px] p-[8px] pl-[20px] rounded-[10px] bg-blue-300 text-[#fff] ml-[80px] mt-[20px]    ">
                                darling ohayo
                            </div>
                        </div>
                        <p className="text-2xs leading-8 font-semibold   "> 😁 Lorem ipsum dolor sit, <br />😊 amet consectetur adipisicing elit. <br />😉 Officiis tenetur perspiciatis <br /> 😎 voluptatibus perferendis dolorum <br /> <hr /> 😑 laboriosam assumenda porro  <br /> 🥰 quisquam. Doloremque corrupti est <br /> </p>
                    </div>
                )}


                <div className="    "   >
                    <div className="w-[412px] h-[66px] p-[5px] bg-gray-200 border-[1px] border-gray-400  rounded-[15px] mb-[20px]  ">
                        <h2 className="font-semibold">Next:
                            Lana Del Rey - White Mustang (Lyrics) <br /> <span className="text-gray-500  text-xs  ">Джем – Lana Del Rey - Salvatore (Lyrics)</span>
                        </h2>
                    </div>


                    <div onClick={() => setVideo(!video)} className=" cursor-pointer flex gap-[10px] mb-[10px] hover:bg-gray-100 ">
                        <img className="w-[227px h-[118px]" src="/Skrinshot 2026-07-22 110637 copy.png" alt="" />

                        <div>
                            <h2 className="font-semibold   ">Tame Impala, Jennie <br /> Dracula (Jennie Remi... <img className="ml-[180px] w-[50px] mt-[-50px] h-[50px] p-[10px] rounded-full     " width="24" height="20" src="https://img.icons8.com/material-rounded/24/menu-2.png" alt="menu-2" /> </h2>
                            <p className="text-xs text-gray-500    ">Nable vibes <br />127 vuies. 3 month a.... </p>
                        </div>
                    </div>



                    <div  onClick={() => setVide(!vide)}  className="flex gap-[10px]  mb-[10px] hover:bg-gray-100">
                        <img className="w-[227px h-[118px]" src="/Skrinshot 2026-07-22 110734.png" alt="" />

                        <div>
                            <h2 className="font-semibold   ">Salvetore Aurora <img className="ml-[180px] w-[50px] mt-[-50px] h-[50px] p-[10px] rounded-full    " width="24" height="20" src="https://img.icons8.com/material-rounded/24/menu-2.png" alt="menu-2" /> </h2>
                            <p className="text-xs text-gray-500    ">Nable vibes <br />127 vuies. 3 month a.... </p>
                        </div>
                    </div>


                    <div className="flex gap-[10px]  mb-[10px] hover:bg-gray-100">
                        <img className="w-[227px h-[118px]" src="/Skrinshot 2026-07-22 110754.png" alt="" />

                        <div>
                            <h2 className="font-semibold   ">Golden Brown Vibes <br /> (Brown Remi... <img className="ml-[180px] w-[50px] mt-[-50px] h-[50px] p-[10px] rounded-full    " width="24" height="20" src="https://img.icons8.com/material-rounded/24/menu-2.png" alt="menu-2" /> </h2>
                            <p className="text-xs text-gray-500    ">Nable vibes <br />127 vuies. 3 month a.... </p>
                        </div>
                    </div>

                    =
                    <div className="flex gap-[10px]  mb-[10px] hover:bg-gray-100">
                        <img className="w-[227px h-[118px]" src="/Skrinshot 2026-07-22 110526.png" alt="" />

                        <div>
                            <h2 className="font-semibold   "> Summertime Sadness <br /> lana del rey (Jennie Remi... <img className="ml-[180px] w-[50px] mt-[-50px] h-[50px] p-[10px] rounded-full     " width="24" height="20" src="https://img.icons8.com/material-rounded/24/menu-2.png" alt="menu-2" /> </h2>
                            <p className="text-xs text-gray-500    ">Nable vibes <br />127 vuies. 3 month a.... </p>
                        </div>
                    </div>


                    <div className="flex gap-[10px]  mb-[10px] hover:bg-gray-100">
                        <img className="w-[227px h-[118px]" src="/Skrinshot 2026-07-22 110705.png" alt="" />

                        <div>
                            <h2 className="font-semibold   ">Tame Impala, Jennie <br /> Dracula (Jennie Remi... <img className="ml-[180px] w-[50px] mt-[-50px] h-[50px] p-[10px] rounded-full     " width="24" height="20" src="https://img.icons8.com/material-rounded/24/menu-2.png" alt="menu-2" /> </h2>
                            <p className="text-xs text-gray-500    ">Nable vibes <br />127 vuies. 3 month a.... </p>
                        </div>
                    </div>


                    <div className="flex gap-[10px]  mb-[10px] hover:bg-gray-100">
                        <img className="w-[227px h-[118px]" src="/Skrinshot 2026-07-22 110721.png" alt="" />

                        <div>
                            <h2 className="font-semibold   ">Tame Impala, Jennie <br /> Dracula (Jennie Remi... <img className="ml-[180px] w-[50px] mt-[-50px] h-[50px] p-[10px] rounded-full      " width="24" height="20" src="https://img.icons8.com/material-rounded/24/menu-2.png" alt="menu-2" /> </h2>
                            <p className="text-xs text-gray-500    ">Nable vibes <br />127 vuies. 3 month a.... </p>
                        </div>
                    </div>

                    <div className="flex gap-[10px] mb-[10px] hover:bg-gray-100">
                        <img className="w-[227px h-[118px]" src="/Skrinshot 2026-07-22 110559.png" alt="" />

                        <div>
                            <h2 className="font-semibold   ">Tame Impala, Jennie <br /> Dracula (Jennie Remi... <img className="ml-[180px] w-[50px] mt-[-50px] h-[50px] p-[10px] rounded-full     " width="24" height="20" src="https://img.icons8.com/material-rounded/24/menu-2.png" alt="menu-2" /> </h2>
                            <p className="text-xs text-gray-500    ">Nable vibes <br />127 vuies. 3 month a.... </p>
                        </div>
                    </div>

                    <div className="flex gap-[10px] mb-[10px] hover:bg-gray-100">
                        <img className="w-[227px h-[118px]" src="/Skrinshot 2026-07-22 110617.png" alt="" />

                        <div>
                            <h2 className="font-semibold   ">Tame Impala, Jennie <br /> Dracula (Jennie Remi... <img className="ml-[180px] w-[50px] mt-[-50px] h-[50px] p-[10px] rounded-full bg-[#fff]     " width="24" height="20" src="https://img.icons8.com/material-rounded/24/menu-2.png" alt="menu-2" /> </h2>
                            <p className="text-xs text-gray-500    ">Nable vibes <br />127 vuies. 3 month a.... </p>
                        </div>
                    </div>


                </div>


            </div>

        </div>

    )
}

export default Youtube