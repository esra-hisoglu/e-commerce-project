import CategoryCard from "./CategoryCard.jsx";

export default function ShopCategories(){
    return(
        <div className="flex flex-col w-full items-center overflow-hidden bg-[#FAFAFA]">
            <div className="flex flex-col w-full max-w-[333px] items-start justify-start gap-[18px] py-[24px] overflow-hidden 
            lg:flex-row lg:max-w-[1088px] lg:items-start lg:gap-[15px] lg:pb-[48px] lg:pt-0">
                <div className="flex flex-col w-full max-w-[333px] items-start justify-start gap-[15px] overflow-hidden lg:contents">
                    <CategoryCard />
                    <CategoryCard />
                    <CategoryCard />
                </div>
                <div className="flex flex-col w-full items-start justify-start gap-[19px] overflow-hidden lg:contents">
                    <CategoryCard />
                    <CategoryCard />
                </div>
            </div>
        </div>
    )
}