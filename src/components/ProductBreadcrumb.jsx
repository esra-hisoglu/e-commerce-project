import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

export default function ProductBreadcrumb() {
    return (
        <div className="flex flex-row w-fit items-center justify-start gap-[15px] py-[10px] overflow-hidden">
            <Link to="/" className="font-[Montserrat] font-bold text-[14px] leading-[24px] tracking-[0.2px] 
            text-[#252B42]">Home</Link>
            <ChevronRight className="w-[16px] h-[16px] text-[#BDBDBD]" />
            <h6 className="font-[Montserrat] font-bold text-[14px] leading-[24px] tracking-[0.2px] text-[#737373] lg:text-[#BDBDBD]">
                Shop</h6>
        </div>
    )
}