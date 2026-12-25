import ProductCard from "./ProductCard";
import Pagination from "./Pagination";

export default function ShopProducts() {
    return (
        <div className="w-full bg-white overflow-hidden">
            <div className="flex flex-col w-full max-w-[328px] mx-auto items-center justify-start gap-[48px] py-[80px] overflow-hidden lg:max-w-[1124px] lg:py-[48px]">
                <div className="flex flex-col w-full items-start justify-center gap-[30px] lg:flex-row lg:max-w-[1048px] lg:justify-start">
                    <div className="flex flex-col w-full items-center lg:max-w-[238px]">
                        <ProductCard isShopPage={true} />
                    </div>
                    <div className="flex flex-col w-full items-center lg:max-w-[238px]">
                        <ProductCard isShopPage={true} />
                    </div>
                    <div className="flex flex-col w-full items-center lg:max-w-[238px]">
                        <ProductCard isShopPage={true} />
                    </div>
                    <div className="flex flex-col w-full items-center lg:max-w-[238px]">
                        <ProductCard isShopPage={true} />
                    </div>
                </div>
                <div className="hidden lg:flex lg:flex-row w-full items-start justify-start gap-[30px] lg:max-w-[1048px]">
                    <div className="flex flex-col w-full items-center lg:max-w-[238px]">
                        <ProductCard isShopPage={true} />
                    </div>
                    <div className="flex flex-col w-full items-center lg:max-w-[238px]">
                        <ProductCard isShopPage={true} />
                    </div>
                    <div className="flex flex-col w-full items-center lg:max-w-[238px]">
                        <ProductCard isShopPage={true} />
                    </div>
                    <div className="flex flex-col w-full items-center lg:max-w-[238px]">
                        <ProductCard isShopPage={true} />
                    </div>
                </div>
                <div className="hidden lg:flex lg:flex-row w-full items-start justify-start gap-[30px] lg:max-w-[1048px]">
                    <div className="flex flex-col w-full items-center lg:max-w-[238px]">
                        <ProductCard isShopPage={true} />
                    </div>
                    <div className="flex flex-col w-full items-center lg:max-w-[238px]">
                        <ProductCard isShopPage={true} />
                    </div>
                    <div className="flex flex-col w-full items-center lg:max-w-[238px]">
                        <ProductCard isShopPage={true} />
                    </div>
                    <div className="flex flex-col w-full items-center lg:max-w-[238px]">
                        <ProductCard isShopPage={true} />
                    </div>
                </div>
                <Pagination />
            </div>
        </div>
    )
}