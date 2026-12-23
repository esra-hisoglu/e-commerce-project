import BlogCard from "./BlogCard";

export default function FeaturedPosts() {
    return(
        <div className="flex flex-col w-full items-center bg-white overflow-hidden">
            <div className="flex flex-col w-full items-center gap-[80px] py-[80px] overflow-hidden lg:py-[112px] lg:max-w-[1050px]">
                <div className="flex flex-col w-full max-w-[261px] items-center text-center gap-[10px] lg:max-w-[692px]">
                    <h6 className="font-[Montserrat] font-bold text-[14px] leading-[24px] tracking-[0.2px] text-[#23A6F0]">
                        Practice Advice</h6>
                    <h3 className="font-[Montserrat] font-bold text-[40px] leading-[50px] tracking-[0.2px] text-[#252B42]">
                        Featured <br className="lg:hidden" /> Products</h3>
                    <p className="font-[Montserrat] font-normal text-[14px] leading-[20px] tracking-[0.2px] text-[#737373]">
                        Problems trying to resolve the <br /> conflict between the two major</p>
                </div>
                <div className="flex flex-col w-full max-w-[329px] items-start justify-center gap-[30px] lg:flex-row lg:max-w-[1045px]">
                    <BlogCard />
                    <BlogCard />
                    <BlogCard />
                </div>
            </div>
        </div>
    )
}