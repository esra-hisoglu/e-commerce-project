import pngCover3 from "../assets/png-cover.3.png";
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function ProductSlider() {
    return (
        <div className="flex flex-col w-full items-center bg-[#23856D] relative overflow-hidden h-auto pt-[48px] lg:pt-0 lg:h-[709px] lg:rounded-[5px]">
            <div className="flex flex-col w-full items-center gap-[80px] pt-[112px] lg:max-w-[1036px] lg:items-start overflow-hidden">
                <div className="flex flex-col items-center w-full gap-[30px] pt-[48px] overflow-hidden lg:flex-row lg:items-start lg:pt-0">
                    <div className="flex flex-col w-full items-center gap-[35px] text-center overflow-hidden lg:max-w-[509px] lg:items-start lg:text-left lg:gap-[30px] lg:pt-[60px]">
                        <h5 className="font-[Montserrat] font-bold text-[16px] leading-[24px] tracking-[0.1px] text-[#FFFFFF] lg:font-normal lg:text-[20px] lg:leading-[30px] lg:tracking-[0.2px]">
                            SUMMER 2020</h5>
                        <h1 className="font-[Montserrat] font-bold text-[40px] leading-[50px] tracking-[0.2px] text-[#FFFFFF] lg:text-[58px] lg:leading-[80px]">
                            Vita Classic <br className="lg:hidden" /> Product</h1>
                        <h4 className="font-[Montserrat] font-normal text-[20px] leading-[30px] tracking-[0.2px] text-[#FFFFFF] lg:hidden">
                            We know how large objects <br /> will act, but things on a <br />small scale.</h4>
                        <h4 className="font-[Montserrat] font-normal text-[14px] leading-[20px] tracking-[0.2px] text-[#FFFFFF] hidden lg:block">
                            We know how large objects will act, We know <br /> how are objects will act, We know</h4>
                        <div className="flex flex-col items-center gap-[20px] lg:flex-row lg:gap-[34px]">
                            <h5 className="font-[Montserrat] font-bold text-[24px] leading-[32px] tracking-[0.1px] text-[#FFFFFF]">$16.48</h5>
                            <button className="flex flex-col items-center gap-[10px] px-[40px] py-[15px] bg-[#2DC071] rounded-[5px] 
                            overflow-hidden font-[Montserrat] font-bold text-[14px] leading-[22px] tracking-[0.2px] text-[#FFFFFF]">
                                ADD TO CART</button>
                        </div>
                    </div>
                    <div className="flex flex-col items-center w-full lg:max-w-[510px] overflow-hidden">
                        <img src={pngCover3} alt="PNG Cover 3" className="w-full h-auto object-cover lg:w-[443px] lg:h-[685px]" />
                    </div>
                </div>
            </div>
            <ChevronLeft strokeWidth={1} className="absolute left-[20px] top-[589px] w-[60px] h-[60px] text-white lg:top-1/2 lg:-translate-y-1/2" />
            <ChevronRight strokeWidth={1} className="absolute right-[20px] top-[589px] w-[60px] h-[60px] text-white lg:top-1/2 lg:-translate-y-1/2" />
            <div className="hidden lg:flex flex-row w-[126px] h-[10px] gap-[1px] overflow-hidden absolute left-1/2 -translate-x-1/2 bottom-[49px]">
                <div className="w-[62px] h-[10px] bg-white"></div>
                <div className="w-[63px] h-[10px] bg-white/50"></div>
            </div>
        </div>
    )
}