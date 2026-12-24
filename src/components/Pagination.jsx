export default function Pagination(){
    return(
        <nav className="w-[313px] h-[74px] overflow-hidden rounded-[6.73px] bg-white border-[1.35px] border-[#BDBDBD] 
        shadow-[0_2px_4px_0_rgba(0,0,0,0.1)]">
            <ul className="flex flex-row w-fit items-start justify-start">
                <li><button className="flex items-center justify-center p-[25px] overflow-hidden bg-[#F3F3F3] 
                border-[1px] border-[#BDBDBD] font-[Montserrat] font-bold text-[14px] leading-[24px] tracking-[0.2px] 
                text-[#BDBDBD]">
                    First</button>
                </li>
                <li><button className="flex items-center justify-center px-[20px] py-[25px] overflow-hidden bg-white
                border-[1px] border-[#E9E9E9] font-[Montserrat] font-bold text-[14px] leading-[24px] tracking-[0.2px] text-[#23A6F0]">
                    1</button>
                </li>
                <li><button className="flex items-center justify-center px-[20px] py-[25px] overflow-hidden bg-[#23A6F0] 
                border-[1px] border-[#E9E9E9] font-[Montserrat] font-bold text-[14px] leading-[24px] tracking-[0.2px] text-white">
                    2</button>
                </li>
                <li><button className="flex items-center justify-center px-[20px] py-[25px] overflow-hidden bg-white 
                border-[1px] border-[#E9E9E9] font-[Montserrat] font-bold text-[14px] leading-[24px] tracking-[0.2px] text-[#23A6F0]">
                    3</button>
                </li>
                <li><button className="flex items-center justify-center p-[25px] overflow-hidden bg-white 
                border-[1px] border-[#E8E8E8] font-[Montserrat] font-bold text-[14px] leading-[24px] tracking-[0.2px] 
                text-[#23A6F0]">
                    Next</button>
                </li>
            </ul>
        </nav>
    )
}