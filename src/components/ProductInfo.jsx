import { Star, Heart, ShoppingCart, Eye } from "lucide-react";

export default function ProductInfo() {
    return (
        <div className="flex flex-col w-full pl-[24px] pt-[11px] pb-[24px] items-start justify-start overflow-hidden lg:max-w-[510px]">
            <h4 className="w-fit font-[Montserrat] font-normal text-[20px] leading-[30px] tracking-[0.2px] text-[#252B42]">
                Floating Phone
            </h4>
            <div className="mt-[12px] flex flex-row w-fit items-start justify-start gap-[10px]">
                <div className="flex flex-row w-fit items-start justify-start gap-[5px] overflow-hidden">
                    <Star className="w-[22.01px] h-[22.01px] text-[#F3CD03] fill-[#F3CD03]" />
                    <Star className="w-[22.01px] h-[22.01px] text-[#F3CD03] fill-[#F3CD03]" />
                    <Star className="w-[22.01px] h-[22.01px] text-[#F3CD03] fill-[#F3CD03]" />
                    <Star className="w-[22.01px] h-[22.01px] text-[#F3CD03] fill-[#F3CD03]" />
                    <Star className="w-[22.01px] h-[22.01px] text-[#F3CD03] fill-none" />
                </div>
                <h6 className="w-fit font-[Montserrat] font-bold text-[14px] leading-[24px] tracking-[0.2px] text-[#737373]">
                    10 Reviews
                </h6>
            </div>
            <h5 className="mt-[20px] w-fit font-[Montserrat] font-bold text-[24px] leading-[32px] tracking-[0.1px] text-center text-[#252B42]">
                $1,139.33</h5>
            <div className="mt-[5px] flex flex-row w-fit items-center justify-start gap-[5px]">
                <h6 className="font-[Montserrat] font-bold text-[14px] leading-[24px] tracking-[0.2px] text-[#737373]">
                    Availability :</h6>
                <h6 className="font-[Montserrat] font-bold text-[14px] leading-[24px] tracking-[0.2px] text-[#23A6F0]">
                    In Stock</h6>
            </div>
            <p className="w-full max-w-[271px] mt-[32px] font-[Montserrat] font-normal text-[14px] leading-[20px] tracking-[0.2px] text-[#858585] lg:max-w-[464px]">
                Met minim Mollie non desert Alamo est sit cliquey dolor do met sent. RELIT official consequent door ENIM RELIT Mollie. Excitation venial consequent sent nostrum met.
            </p>
            <hr className="ml-[5px] mt-[16px] w-full max-w-[283px] border-t-[1px] border-[#BDBDBD] lg:max-w-[445px] lg:mt-[27px] lg:ml-[1px]" />
            <div className="mt-[18px] flex flex-row w-fit items-center justify-start gap-[10px] lg:mt-[28px]">
                <div className="w-[30px] h-[30px] rounded-full bg-[#23A6F0]"></div>
                <div className="w-[30px] h-[30px] rounded-full bg-[#2DC071]"></div>
                <div className="w-[30px] h-[30px] rounded-full bg-[#E77C40]"></div>
                <div className="w-[30px] h-[30px] rounded-full bg-[#252B42]"></div>
            </div>
            <div className="mt-[48px] flex flex-row w-fit items-start justify-start gap-[10px] overflow-hidden lg:mt-[67px]">
                <button type="button" className="flex flex-col w-fit items-center justify-start gap-[10px] px-[20px] 
                py-[10px] overflow-hidden rounded-[5px] bg-[#23A6F0] font-[Montserrat] font-bold text-[14px] leading-[24px] 
                tracking-[0.2px] text-[#FFFFFF]">Select Options</button>
                <button type="button" aria-label="Add to favorites" className="flex w-[40px] h-[40px] items-center 
                justify-center overflow-hidden rounded-full bg-[#FFFFFF] border-[#E8E8E8] border-[1px]">
                    <Heart className="w-[20px] h-[20px] text-[#252B42]" /></button>
                <button type="button" aria-label="Add to cart" className="flex w-[40px] h-[40px] items-center 
                justify-center overflow-hidden rounded-full bg-[#FFFFFF] border-[#E8E8E8] border-[1px]">
                    <ShoppingCart className="w-[20px] h-[20px] text-[#252B42]" /></button>
                <button type="button" aria-label="Quick view" className="flex w-[40px] h-[40px] items-center 
                justify-center overflow-hidden rounded-full bg-[#FFFFFF] border-[#E8E8E8] border-[1px]">
                    <Eye className="w-[20px] h-[20px] text-[#252B42]" /></button>
            </div>
        </div>
    )
}