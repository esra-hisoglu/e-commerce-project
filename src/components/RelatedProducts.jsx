import relatedProduct1 from "../assets/related-product-1.png";
import relatedProduct2 from "../assets/related-product-2.png";
import relatedProduct3 from "../assets/related-product-3.png";
import relatedProduct4 from "../assets/related-product-4.png";
import relatedProduct5 from "../assets/related-product-5.png";
import relatedProduct6 from "../assets/related-product-6.png";
import ProductCard from "./ProductCard";

export default function RelatedProducts() {
    return (
        <div className="w-full overflow-hidden bg-[#FAFAFA]">
            <div className="flex flex-col w-full max-w-[331px] mx-auto items-center justify-start gap-[24px] py-[48px] overflow-hidden lg:max-w-[1124px]">
                <div className="flex flex-col w-full max-w-[324px] items-center justify-start overflow-hidden lg:max-w-[1040px] lg:items-start">
                    <h3 className="font-[Montserrat] w-full font-bold text-[24px] leading-[32px] tracking-[0.1px] text-[#252B42] text-center lg:text-left">
                        BESTSELLER PRODUCTS
                    </h3>
                </div>
                <hr className="w-full border-t-[1px] border-[#ECECEC] lg:max-w-[1042px] lg:border-t-[2px]" />
                <div className="flex flex-col w-full max-w-[328px] items-start justify-center gap-[30px] lg:flex-row lg:max-w-[1049px] lg:justify-start">
                    <div className="flex flex-col w-full max-w-[328px] items-center justify-start lg:max-w-[238px] lg:items-start">
                        <ProductCard isRelatedProduct={true} image={relatedProduct1} />
                    </div>
                    <div className="flex flex-col w-full max-w-[328px] items-center justify-start lg:max-w-[238px] lg:items-start">
                        <ProductCard isRelatedProduct={true} image={relatedProduct2} />
                    </div>
                    <div className="flex flex-col w-full max-w-[328px] items-center justify-start lg:max-w-[238px] lg:items-start">
                        <ProductCard isRelatedProduct={true} image={relatedProduct3} />
                    </div>
                    <div className="flex flex-col w-full max-w-[328px] items-center justify-start lg:max-w-[238px] lg:items-start">
                        <ProductCard isRelatedProduct={true} image={relatedProduct4} />
                    </div>
                </div>
                <div className="hidden lg:flex lg:flex-row w-full max-w-[1049px] items-start justify-start gap-[30px]">
                    <div className="flex flex-col w-full max-w-[238px] items-start justify-start">
                        <ProductCard isRelatedProduct={true} image={relatedProduct5} />
                    </div>
                    <div className="flex flex-col w-full max-w-[238px] items-start justify-start">
                        <ProductCard isRelatedProduct={true} image={relatedProduct6} />
                    </div>
                    <div className="flex flex-col w-full max-w-[238px] items-start justify-start">
                        <ProductCard isRelatedProduct={true} image={relatedProduct1} />
                    </div>
                    <div className="flex flex-col w-full max-w-[238px] items-start justify-start">
                        <ProductCard isRelatedProduct={true} image={relatedProduct2} />
                    </div>
                </div>
            </div>
        </div>
    )
}