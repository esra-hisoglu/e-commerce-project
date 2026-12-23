import Carousel from 'react-bootstrap/Carousel';
import productSlide1 from '../assets/product-slide-1.jpg';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import productSlideDesktop from '../assets/product-slide-desktop.jpg';

export default function Slider() {
    return (
        <Carousel
            interval={null}
            className="relative"
            prevIcon={
                <ChevronLeft
                    strokeWidth={1}
                    className="absolute left-[20px] top-1/2 -translate-y-1/2 w-[60px] h-[60px] text-white"
                />
            }
            nextIcon={
                <ChevronRight
                    strokeWidth={1}
                    className="absolute right-[20px] top-1/2 -translate-y-1/2 w-[60px] h-[60px] text-white"
                />
            }
            prevLabel={null}
            nextLabel={null}
        >
            <Carousel.Item>
                <div className="relative w-full h-[753px] lg:h-[716px]">
                    <img
                        src={productSlide1}
                        alt="First slide"
                        className="w-full h-full object-cover lg:hidden"
                    />
                    <img
                        src={productSlideDesktop}
                        alt="Desktop slide"
                        className="w-full h-full object-cover hidden lg:block"
                    />
                    <div className="absolute inset-0 flex flex-col
                items-center justify-center gap-[35px]
                text-white text-center font-[Montserrat] lg:items-start lg:text-left lg:pl-[197.5px]">
                        <h5 className="font-bold text-[16px] leading-[24px] tracking-[0.1px]">SUMMER 2020</h5>
                        <h2 className="font-bold text-[40px] leading-[50px] tracking-[0.2px] lg:text-[58px] lg:leading-[80px]">
                            NEW <br className="lg:hidden" />
                            COLLECTION
                        </h2>
                        <p className="font-normal text-[20px] leading-[30px] tracking-[0.2px]">
                            We know how large objects <br className="lg:hidden" />
                            will act, <br className="hidden lg:block" /> but things on a <br className="lg:hidden" />
                            small scale.
                        </p>
                        <button className="bg-[#2DC071] text-white border-0
                   py-[15px] px-[40px] rounded
                   font-bold text-[24px] leading-[32px]
                   tracking-[0.1px]">
                            SHOP NOW
                        </button>
                    </div>
                    <div className="hidden lg:flex justify-center items-center absolute bottom-[49px] left-0 w-full">
                        <div className="w-[62px] h-[10px] bg-white"></div>
                        <div className="w-[62px] h-[10px] bg-white/50"></div>
                    </div>
                </div>
            </Carousel.Item>
        </Carousel>
    );
}
