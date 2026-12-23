import ProductCard from "./ProductCard";

export default function BestSellerProducts(){
    return(
        <div className="flex flex-col w-full bg-white items-center">
            <div className="flex flex-col items-center w-full max-w-[328px] gap-[48px] py-[80px] lg:max-w-[1124px] lg:gap-[80px]">
                <div className="flex flex-col items-center w-full max-w-[279px] text-center gap-[10px] lg:max-w-[691px]">
                    <p className="font-[Montserrat] font-normal text-[20px] leading-[30px] tracking-[0.2px] text-center text-[#737373]">
                        Featured Products
                    </p>
                    <h1 className="font-[Montserrat] font-bold text-[24px] leading-[32px] tracking-[0.1px] text-center text-[#252B42]">
                        BESTSELLER <br className="lg:hidden" /> PRODUCTS
                    </h1>
                    <p className="font-[Montserrat] font-normal text-[14px] leading-[20px] tracking-[0.2px] text-center text-[#737373]">
                        Problems trying to resolve the <br className="lg:hidden" /> conflict between
                    </p>
                </div>
                <div className="flex flex-col w-full max-w-[328px] gap-[30px] lg:flex-row lg:max-w-[1049px]">
                    <ProductCard />
                    <ProductCard />
                    <ProductCard />
                    <ProductCard />
                </div>
                <div className="flex flex-col w-full max-w-[328px] gap-[30px] lg:flex-row lg:max-w-[1049px]">
                    <ProductCard />
                    <ProductCard />
                    <ProductCard />
                    <ProductCard />
                </div>
            </div>
        </div>
    )
}