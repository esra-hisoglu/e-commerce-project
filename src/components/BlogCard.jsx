import unsplash from "../assets/unsplash_gEZkP23pLZ4.png";
import {AlarmClock, ChartLine, ChevronRight} from "lucide-react";

export default function BlogCard() {
    return(
        <div className="flex flex-col w-full max-w-[328px] items-start bg-white overflow-hidden shadow-[0_2px_4px_0_rgba(0,0,0,0.1)]">
            <div className="w-full h-[300px] overflow-hidden relative">
                <img src={unsplash} alt="unsplash" className="w-full h-full object-cover" />
                <div className="flex flex-row items-center px-[10px] rounded-[3px] bg-[#E74040] overflow-hidden 
                absolute shadow-[0_2px_4px_0_rgba(0,0,0,0.1)] left-[20px] top-[20px]">
                    <span className="font-[Montserrat] font-bold text-[14px] leading-[24px] tracking-[0.2px] text-[#FFFFFF]">
                        NEW</span>
                </div>
            </div>
            <div className="flex flex-col w-full items-start gap-[10px] px-[25px] pt-[25px] pb-[35px] overflow-hidden">
                <div className="flex flex-row justify-start items-center gap-[15px] overflow-hidden">
                    <span className="font-[Montserrat] font-normal text-[12px] leading-[16px] tracking-[0.2px] text-[#8EC2F2]">
                        Google</span>
                    <span className="font-[Montserrat] font-normal text-[12px] leading-[16px] tracking-[0.2px] text-[#737373]">
                        Trending</span>
                    <span className="font-[Montserrat] font-normal text-[12px] leading-[16px] tracking-[0.2px] text-[#737373]">
                        New</span>
                </div>
                <h4 className="font-[Montserrat] font-normal text-[20px] leading-[30px] tracking-[0.2px] text-[#252B42]">
                    Loudest a la Madison #1 <br /> (L'integral)</h4>
                <p className="font-[Montserrat] font-normal text-[14px] leading-[20px] tracking-[0.2px] text-[#737373]">
                    We focus on ergonomics and meeting you where you work. It's only a keystroke away.</p>
                <div className="flex flex-row justify-between items-center w-full py-[15px] overflow-hidden">
                    <div className="flex flex-row justify-start items-center gap-[5px] overflow-hidden">
                        <AlarmClock className="w-[16px] h-[16px] text-[#23A6F0]" />
                        <span className="font-[Montserrat] font-normal text-[12px] leading-[16px] tracking-[0.2px] text-[#737373]">
                        22 April 2021</span>
                    </div>
                    <div className="flex flex-row justify-end items-center gap-[5px] overflow-hidden">
                        <ChartLine className="w-[16px] h-[14.67px] text-[#23856D]" />
                        <span className="font-[Montserrat] font-normal text-[12px] leading-[16px] tracking-[0.2px] text-[#737373]">
                        10 Comments</span>
                    </div>
                </div>
                <div className="flex flex-row items-center gap-[10px] overflow-hidden">
                        <h6 className="font-[Montserrat] font-bold text-[14px] leading-[24px] tracking-[0.2px] text-[#737373]">
                            Learn More</h6>
                        <ChevronRight className="w-[24px] h-[24px] text-[#23A6F0]" />   
                </div>
            </div>
        </div>
    )
}