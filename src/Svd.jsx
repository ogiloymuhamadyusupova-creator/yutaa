import { Link } from "react-router-dom"

function Svd() {
    return (
        <div className="er p-[20px] pl-[270px] text-[#6B4D30]   ">
         
         <iframe className="rounded-[30px] border-[10px] border-[#9E795A]   " width="900" height="540" src="https://www.youtube.com/embed/uAjNXGhSDzc" title="Basque Burnt Cheesecake Recipe | Creamy and gooey easy cheesecake" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
            <h2 className="text-3xl font-semibold ml-[150px]    ">♡ ♡ ♡ ♡ ♡ "How to make San Sibastian" ♡ ♡ ♡ ♡ ♡ </h2>
            <div className="flex gap-[20px] ml-[270px] mt-[20px]  ">
<Link to='/pap'>
<h2 className="w-[150px] h-[40px] mb-[10px]  p-[8px] pl-[50px] rounded-[10px] mt-[20px] bg-[#AF9176]   ">Clouse</h2>

</Link>
<Link to='/san'>
<h2 className="w-[150px] h-[40px] mb-[10px]  p-[8px] pl-[40px] rounded-[10px] mt-[20px] bg-[#AF9176]   ">Ingridients</h2>

</Link>
</div>
        </div>
        
    )
}

export default Svd