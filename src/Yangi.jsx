import { useState } from "react"

function Yangi() {

    const handle = () => {
        alert("salom")

    }




    const [count, setCount] = useState(0)
    const [show, setShow] = useState(true)
    const [chiq, setChiq] = useState(true)
    const [hi, setHi] = useState(true)
    const [more, setmore] = useState(false)







    return (
        <div>
            <button onClick={() => setmore(!more)}>bos</button>
            {more ? (
                <div className="w-[100%] h-[150px] bg-green-200   ">
                    salom hojayin
                </div>


            ) : (
                <div className="w-[100%] h-[100px] bg-blue-200   ">
                    hayir hojayin
                </div>
            )}


            <button onClick={() => setShow(false)}>see you</button> <br />
            {show && (

                <div className=" w-[100%] h-[50px] bg-green-200   ">

                </div>
            )}

            <button onClick={() => setShow(true)}>whats up bro?</button> <br />

            <button onClick={() => setCount(count + 1)}>plus</button>
            <h1>{count}</h1>
            <button onClick={() => setCount(count - 1)}>minus</button> <br />

            <button onClick={handle}> click</button>
            <div className=" w-[300px] h-[400px] bg-red-400   "></div>



            <div className=" flex  ">
                <div className="ml-[600px]    ">
                    <img onClick={() => setChiq(true)} width="100" height="100" src="https://img.icons8.com/clouds/100/microphone.png" alt="microphone" />

                    {chiq && (
                        <div className="w-[560px] ml-[-400px] h-[400px] text-gray-700 p-[30px] rounded-[20px] bg-yellow-100    ">
                            <div className="flex gap-[160px]  ">
                                <h2 className=" text-3xl  font-semibold  ">Ruhsat kutilmoqda</h2>
                                <img onClick={() => setChiq(false)} className="mt-[-20px]   " width="70" height="70" src="https://img.icons8.com/bubbles/100/x.png" alt="x" />
                            </div>
                            <p className="tetx-xs  mt-[10px]  ">Ovozli qidiruv uchun mikrofondan foydalanishga ruxsat bering</p>
                            <img className="ml-[180px] mt-[120px]   " width="100" height="100" src="https://img.icons8.com/bubbles/100/microphone.png" alt="microphone" />
                        </div>
                    )}

                </div>

                <div className="ml-[500px]  ">
                    <img onClick={() => setHi(true)} className="ml-[-0px]  " width="100" height="100" src="https://img.icons8.com/clouds/100/user.png" alt="user" />
                    {hi && (

                        <div className="w-[300px] ml-[-400px] h-[500px] text-gray-700 p-[10px] rounded-[20px] bg-yellow-100    ">
                            <div className="w-[280px] h-[140px] rounded-[15px] bg-blue-100    ">
                                <img onClick={() => setHi(false)} className=" ml-[100px]   " width="70" height="70" src="https://img.icons8.com/bubbles/100/user.png" alt="user" />
                                <div className="w-[130px] h-[40px] p-[8px] pl-[20px] rounded-[10px] bg-blue-300 text-[#fff] ml-[80px] mt-[20px]    ">
                                    darling ohayo
                                </div>
                            </div>
                            <p className="text-2xs leading-8 font-semibold   "> 😁 Lorem ipsum dolor sit, <br />😊 amet consectetur adipisicing elit. <br />😉 Officiis tenetur perspiciatis <br /> 😎 voluptatibus perferendis dolorum <br /> <hr /> 😑 laboriosam assumenda porro  <br /> 🥰 quisquam. Doloremque corrupti est <br /> </p>
                        </div>
                    )}
                    {hi && (

                        <div className="w-[300px] ml-[-400px] h-[420px] text-gray-700 p-[10px] rounded-[20px] bg-[#fff]    ">
                            <img src="/Skrinshot 2026-07-22 130305 copy.png" alt="" />
                        </div>
                    )}



                </div>

            </div>


        </div>

    )
}
export default Yangi