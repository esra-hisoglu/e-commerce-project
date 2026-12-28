import ProductBreadcrumb from "../components/ProductBreadcrumb";
import ProductDetail from "../components/ProductDetail";
import ProductDescription from "../components/ProductDescription";
import RelatedProducts from "../components/RelatedProducts";
import Clients from "../components/Clients";

export default function ProductDetailPage(){
    return(
        <div className="flex flex-col w-full items-center justify-start py-[24px] overflow-hidden bg-[#FAFAFA]">
            <div className="flex w-full items-center justify-center overflow-hidden lg:flex-row lg:max-w-[1033px] lg:gap-[30px] lg:justify-start">
                <ProductBreadcrumb />
            </div>
            <ProductDetail />
            <ProductDescription />
            <RelatedProducts />
            <Clients />
        </div>
    )
}