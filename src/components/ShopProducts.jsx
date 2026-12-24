import ProductCard from "./ProductCard";
import Pagination from "./Pagination";

export default function ShopProducts(){
    return(
        <div className="w-full bg-white overflow-hidden">
            <div className="flex flex-col w-full max-w-[328px] mx-auto items-center justify-start gap-[48px] py-[80px] overflow-hidden">
                <div className="flex flex-col w-full items-start justify-center gap-[30px]">
                    <div className="flex flex-col w-full items-center">
                        <ProductCard />
                    </div>
                    <div className="flex flex-col w-full items-center">
                        <ProductCard />
                    </div>
                    <div className="flex flex-col w-full items-center">
                        <ProductCard />
                    </div>
                    <div className="flex flex-col w-full items-center">
                        <ProductCard />
                    </div>
                </div>
                <Pagination />
            </div>
        </div>
    )
}