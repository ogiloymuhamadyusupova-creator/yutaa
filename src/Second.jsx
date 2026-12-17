import { Link } from "react-router-dom"
function Second() {
    return (
        <div className=" da w-[100%] h-[950px] bg-[#ced8e9]   ">

            <div className=" as w-[94px] h-[94px] bg-[#fff] rounded-full   ">

            </div>
            <div className=" af w-[172px] h-[172px]  rounded-full border-[35px] border-orange-300    ">

            </div>
            <div className=" aq w-[558px] h-[558px]  rounded-full border-[15px] border-[#fff]    ">
                <img className=" az rounded-full   " src="/rew.jpg" alt="" />
            </div>
            <div className=" ac w-[196px] h-[196px] bg-[#fff] rounded-full   ">

            </div>
            <div className=" wq w-[432px] h-[675px] ml-[300px] pt-[300px]  ">
                <h2 className="text-6xl text-[#8da3d8]  mb-[30px] font-bold    ">Our Center</h2>
                <p className="text-lg mb-[20px]  ">Vitae congue mauris rhoncus aenean vel <br /> elit scelerisque. Consequat nisl vel <br /> pretium lectus quam id leo in vitae. <br /> Dictum sit amet justo donec enim diam <br /> vulputate. Sociis natoque penatibus et <br /> magnis dis parturient. Molestie ac feugiat <br /> sed lectus vestibulum mattis.</p>
                <p>Image from <a className="text-[#8da3d8]" href="">Freepik</a></p>
                <Link to='/you'>
                <a href="">
                    <div className="bg-[#8da3d8] font-bold w-[214px] h-[64px]  text-[#fff] text-lg  p-[15px] pl-[50px] mt-[20px]  " >
                        <h2>LEARN MORE</h2>

                    </div>
                </a>
                </Link>
            </div>
        </div>
    )
}

export default Second