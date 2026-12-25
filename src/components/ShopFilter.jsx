import { LayoutGrid, ListChecks } from "lucide-react";

export default function ShopFilter(){
    return(
        <div className="flex flex-col items-center w-full bg-[#FFFFFF] overflow-hidden">
            <div className="flex flex-col w-full items-center py-[24px] overflow-hidden lg:max-w-[1050px]">
                <div className="flex flex-col w-fit items-center gap-[24px] overflow-hidden lg:flex-row lg:w-full lg:max-w-[1049px] lg:gap-0 lg:justify-between">
                    <div className="flex flex-row w-fit justify-start items-center gap-[15px] px-[1px]">
                        <h6 className="font-[Montserrat] font-bold text-[14px] leading-[24px] tracking-[0.2px] text-[#737373]">
                            Showing all 12 results</h6>
                    </div>
                    <div className="flex flex-row w-fit items-center justify-start gap-[15px] px-[1px]">
                        <h6 className="font-[Montserrat] font-bold text-[14px] leading-[24px] tracking-[0.2px] text-[#737373]">
                            Views:</h6>
                        <div className="flex flex-row w-fit items-center justify-start gap-[15px]">
                            <button className="flex flex-row w-fit items-center justify-start p-[15px] rounded-[5px] border-[1px] 
                            border-[#ECECEC] overflow-hidden"><LayoutGrid className="w-[16px] h-[16px] overflow-hidden 
                            text-[#252B42] fill-[#252B42]" /></button>
                            <button className="flex flex-row w-fit items-center justify-start p-[15px] rounded-[5px] border-[1px] 
                            border-[#ECECEC] overflow-hidden"><ListChecks className="w-[16px] h-[16px] overflow-hidden 
                            text-[#737373]" /></button>
                        </div>
                    </div>
                    <div className="flex flex-row w-fit items-center justify-start gap-[15px] px-[1px]">
                        <div className="w-[141px] h-[50px] overflow-hidden">
                            <select className="w-full h-full overflow-hidden rounded-[5px] bg-[#F9F9F9] border-[#DDDDDD] border-[1px] 
                            font-[Montserrat] font-normal text-[14px] leading-[28px] tracking-[0.2px] text-[#737373] pl-[17px]">
                                <option>Popularity</option>
                            </select>
                        </div>
                        <button className="flex flex-col items-center w-[94px] px-[20px] py-[10px] gap-[10px] overflow-hidden 
                            bg-[#23A6F0] self-stretch rounded-[5px] font-[Montserrat] font-bold text-[14px] leading-[24px] 
                            tracking-[0.2px] text-[#FFFFFF]">Filter</button>
                    </div>
                </div>
            </div>
        </div>
    )
}