import ProductBreadcrumb from "./ProductBreadcrumb";

export default function ShopTitle(){
    return(
        <div className="flex flex-col w-full py-[24px] items-center overflow-hidden bg-[#FAFAFA]">
            <div className="flex flex-col w-full items-start gap-[30px] overflow-hidden lg:flex-row lg:max-w-[1049px] lg:items-center">
                <div className="flex flex-col w-full items-center py-[24px] overflow-hidden lg:items-start lg:justify-start lg:max-w-[510px] lg:py-0">
                    <h2 className="font-[Montserrat] font-bold text-[24px] leading-[32px] tracking-[0.1px] 
                    text-[#252B42]">Shop</h2>
                </div>
                <div className="flex flex-col w-full items-center gap-[5px] overflow-hidden lg:max-w-[509px] lg:items-end">
                    <ProductBreadcrumb />
                </div>
            </div>
        </div>
    )
}