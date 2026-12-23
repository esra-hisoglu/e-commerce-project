import asianWoman from "../assets/asian-woman-man-with-winter-clothes 1.png";

export default function NeuralUniverse() {
    return(
        <div className="flex flex-col w-full items-start pt-[120px] bg-white overflow-hidden lg:h-[682px] lg:pt-0">
            <div className="flex flex-col items-center w-full gap-[28.1px] overflow-hidden lg:flex-row-reverse lg:gap-[30px]">
                <div className="flex flex-col w-full max-w-[394.33px] items-center text-center gap-[32.78px] 
                overflow-hidden lg:max-w-[573px] lg:justify-center lg:items-start lg:text-left lg:gap-[30px]">
                    <h5 className="font-[Montserrat] font-bold text-[16px] leading-[24px] tracking-[0.1px] text-[#BDBDBD]">
                        SUMMER 2020</h5>
                    <h1 className="font-[Montserrat] font-bold text-[40px] leading-[50px] tracking-[0.2px] text-[#252B42]">
                        Part of the <br className="lg:hidden"/> Neural <br /> Universe</h1>
                    <h4 className="font-[Montserrat] font-normal text-[20px] leading-[30px] tracking-[0.2px] text-[#737373]">
                        We know how large <br className="lg:hidden"/> objects will act, <br className="hidden lg:block" /> 
                        but <br className="lg:hidden"/> things on a small scale.</h4>
                    <div className="flex flex-col items-center gap-[25px] lg:flex-row lg:gap-[10px]">
                        <button className="py-[15px] px-[40px] overflow-hidden rounded-[5px] bg-[#23A6F0] 
                        font-[Montserrat] font-bold text-[14px] leading-[22px] tracking-[0.2px] text-[#FFFFFF] lg:bg-[#2DC071]">BUY NOW</button>
                        <button className="px-[40px] py-[15px] rounded-[5px] overflow-hidden border border-[#23A6F0] 
                        bg-transparent font-[Montserrat] font-bold text-[14px] leading-[22px] tracking-[0.2px] text-[#23A6F0] lg:border-[#2DC071] lg:text-[#2DC071]">
                            <span className="lg:hidden">Learn More</span><span className="hidden lg:block">
                                READ MORE</span></button>
                    </div>
                </div>
                <div className="flex flex-col w-full items-center overflow-hidden lg:max-w-[704px] lg:h-[682px] lg:overflow-visible">
                    <img src={asianWoman} alt="Asian Woman" className="w-full max-w-[386px] h-[300.49px] object-contain lg:max-w-[704px] lg:h-[682px]" />
                </div>
            </div>
        </div>
    )
}