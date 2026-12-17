import { Link } from "react-router-dom"
function Birin() {
    return (
        <div className="w-[100%] h-[720px] fixed  bg-[#9ebed8]   p-[100px] pt-[200px] pl-[250px] ">
            <Link to='/bir'>
                <div className="text-3xl font-semibold p-[6px] pl-[15px] text-[#fff] ml-[1200px] mt-[-150px] hover:bg-[#fff]    hover:text-[#9ebed8] w-[50px] h-[50px] rounded-[10px]    ">X</div>
            </Link>
            <div className="flex mt-[100px] ">
<div className="w-[570px]  h-[554px]            ">
                <h2 className="text-5xl text-[#fff] font-semibold mb-[20px] ">Make your marketing <br /> more effective</h2>
                <p className="text-xl ">Delectus recteque has ne, no pro tation commodo. <br /> Ea libris utamur vix, in sumo augue soluta vis. <br />suspendisse interdum consectetur libero. </p>
                <p className="text-xl ">Image from <a className="text-purple-500 font-semibold   " href="">Freepik</a></p>

                <div className="w-[221px] text-[#fff] h-[65px] bg-orange-400 rounded-[20px] ml-[10px]  mt-[35px] p-[15px] pl-[30px] text-2xl font-semibold  ">READ MORE</div>

            </div>
            <div>
                <img className="w-[530px] h-[564px] mt-[-70px]    " src="/smile.png" alt="" />

            </div>
            </div>
            
        </div>

    )


}

export default Birin
