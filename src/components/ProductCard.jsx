import React from "react";
import productCover from "../assets/product-cover.png";
import {Link} from "react-router-dom";

export default function ProductCard({isShopPage = false, isRelatedProduct = false, image = productCover}) {
    return(
        <Link to="/product" className="flex flex-col w-full bg-white overflow-hidden">
            <div className={`w-full h-[427px] overflow-hidden ${isShopPage ? "lg:h-[300px]" : ""} ${isRelatedProduct ? "lg:h-[280px]" : ""}`}>
                <img src={image} alt="product-card" className="w-full h-full object-cover" />
            </div>
            <div className={`flex flex-col w-full gap-[10px] px-[25px] pb-[35px] pt-[25px] overflow-hidden ${isRelatedProduct ? "items-start" : "items-center"}`}>
                <p className={`font-[Montserrat] font-bold text-[16px] leading-[24px] tracking-[0.1px] text-[#252B42] ${isRelatedProduct ? "text-left" : "text-center"}`}>
                    Graphic Design
                </p>
                <p className={`font-[Montserrat] font-bold text-[14px] leading-[24px] tracking-[0.2px] text-[#737373] ${isRelatedProduct ? "text-left" : "text-center"}`}>
                    English Department
                </p>
                <div className="flex flex-row gap-[5px] px-[3px] py-[5px]">
                    <h5 className="font-[Montserrat] font-bold text-[16px] leading-[24px] tracking-[0.1px] text-center text-[#BDBDBD]">
                        $16.48
                    </h5>
                    <h5 className="font-[Montserrat] font-bold text-[16px] leading-[24px] tracking-[0.1px] text-center text-[#23856D]">
                        $6.48
                    </h5>
                </div>
                {!isRelatedProduct && (
                <div className="flex flex-row gap-[6.08px]">
                    <div className="w-[16px] h-[16px] rounded-full bg-[#23A6F0]"></div>
                    <div className="w-[16px] h-[16px] rounded-full bg-[#23856D]"></div>
                    <div className="w-[16px] h-[16px] rounded-full bg-[#E77C40]"></div>
                    <div className="w-[16px] h-[16px] rounded-full bg-[#252B42]"></div>
                </div>
                )}
            </div>
        </Link>
    )
}