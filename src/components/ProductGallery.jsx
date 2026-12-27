import singleProductCover2 from "../assets/single-product-1-cover-2.jpg";
import singleProductCover1 from "../assets/single-product-1-cover-1.jpg";
import VectorPrev from "../assets/Vector-Prev.png";
import VectorNext from "../assets/Vector-Next.png";
import singleProductThumb1 from "../assets/single-product-1-thumb-1.jpg";
import singleProductThumb2 from "../assets/single-product-1-thumb-2.jpg";
import { useState } from "react";

export default function ProductGallery() {
    const [activeIndex, setActiveIndex] = useState(1);
    const productImages = [singleProductCover1, singleProductCover2];
    return (
        <div className="w-full overflow-hidden lg:max-w-[510px] lg:pb-[4px]">
            <div className="relative w-full rounded-[5px] lg:max-w-[506px]">
                <div className="w-full h-[277px] overflow-hidden lg:h-[450px]">
                    <div className="w-full h-full overflow-hidden">
                        <img src={productImages[activeIndex]} alt={activeIndex === 0 ? "Gray chair" : "Yellow armchair"} className="w-full h-full object-cover" />
                    </div>
                </div>
                <button type="button" aria-label="Previous image" onClick={() => setActiveIndex((activeIndex - 1 + productImages.length) % productImages.length)} className="absolute left-[40px] top-[118.53px] w-[24px] h-[44.47px] overflow-hidden lg:top-[258.53px]">
                    <img src={VectorPrev} alt="" className="w-full h-full object-contain" />
                </button>
                <button type="button" aria-label="Next image" onClick={() => setActiveIndex((activeIndex + 1) % productImages.length)} className="absolute right-[35px] top-[119px] w-[24px] h-[44.47px] overflow-hidden lg:top-[259px]">
                    <img src={VectorNext} alt="" className="w-full h-full object-contain" />
                </button>
                <div className="mt-[42px] flex flex-row w-full max-w-[219px] h-[75px] gap-[19px] overflow-hidden lg:mt-[21px]">
                    <button type="button" aria-label="Show first product image" onClick={() => setActiveIndex(0)} className="w-[100px] h-full overflow-hidden">
                        <img src={singleProductThumb1} alt="" className={`w-full h-full object-cover ${activeIndex === 0 ? "opacity-100" : "opacity-50"}`} />
                    </button>
                    <button type="button" aria-label="Show second product image" onClick={() => setActiveIndex(1)} className="w-[100px] h-full overflow-hidden">
                        <img src={singleProductThumb2} alt="" className={`w-full h-full object-cover ${activeIndex === 1 ? "opacity-100" : "opacity-50"}`} />
                    </button>
                </div>
            </div>
        </div>
    )
}