import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

export default function ShopTitle(){
    return(
        <div className="flex flex-col w-full py-[24px] items-center overflow-hidden bg-[#FAFAFA]">
            <div className="flex flex-col w-full items-start gap-[30px] overflow-hidden lg:flex-row lg:max-w-[1049px] lg:items-center">
                <div className="flex flex-col w-full items-center py-[24px] overflow-hidden lg:items-start lg:justify-start lg:max-w-[510px] lg:py-0">
                    <h2 className="font-[Montserrat] font-bold text-[24px] leading-[32px] tracking-[0.1px] 
                    text-[#252B42]">Shop</h2>
                </div>
                <div className="flex flex-col w-full items-center gap-[5px] overflow-hidden lg:max-w-[509px] lg:items-end">
                    <div className="flex flex-row w-fit items-center justify-start gap-[15px] py-[10px] overflow-hidden">
                        <Link to="/" className="font-[Montserrat] font-bold text-[14px] leading-[24px] tracking-[0.2px] 
                        text-[#252B42]">Home</Link>
                        <ChevronRight className="w-[16px] h-[16px] text-[#BDBDBD]" />
                        <h6 className="font-[Montserrat] font-bold text-[14px] leading-[24px] tracking-[0.2px] text-[#737373] lg:text-[#BDBDBD]">
                            Shop</h6>
                    </div>
                </div>
            </div>
        </div>
    )
}