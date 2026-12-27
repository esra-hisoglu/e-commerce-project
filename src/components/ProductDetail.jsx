import ProductGallery from "../components/ProductGallery";
import ProductInfo from "./ProductInfo";

export default function ProductDetail(){
    return(
        <div className="w-full overflow-hidden bg-[#FAFAFA]">
            <div className="flex flex-col w-full max-w-[348px] mx-auto items-start justify-start py-[48px] overflow-hidden lg:max-w-[1050px] lg:pt-0">
                <div className="flex flex-col w-full items-start justify-start gap-[30px] overflow-hidden lg:flex-row">
                    <ProductGallery />
                    <ProductInfo />
                </div>
            </div>
        </div>
    )
}