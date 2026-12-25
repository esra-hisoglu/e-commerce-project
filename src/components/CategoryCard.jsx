import CardCover5 from "../assets/card-cover-5.jpg";

export default function CategoryCard(){
    return(
        <div className="w-full max-w-[332px] h-[300px] overflow-hidden lg:max-w-[205px] lg:h-[223px]">
            <div className="w-full h-full overflow-hidden bg-[#FFFFFF] relative">
                <div className="flex flex-col items-center justify-center gap-[10px] overflow-hidden absolute inset-0 z-10">
                    <h6 className="font-[Montserrat] font-bold text-[16px] leading-[24px] tracking-[0.1px] text-[#FFFFFF]">
                        CLOTHS</h6>
                    <h6 className="font-[Montserrat] font-bold text-[14px] leading-[24px] tracking-[0.2px] text-[#FFFFFF] lg:font-normal">
                        5 Items</h6>
                </div>
                <div className="w-full h-full overflow-hidden relative">
                    <div className="inset-0 z-[1] bg-[#212121]/25 absolute" />
                    <img src={CardCover5} alt="CardCover5" className="w-full h-full object-cover" />
                </div>
            </div>
        </div>
    )
}