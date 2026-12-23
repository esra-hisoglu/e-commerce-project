import CategoryCard from "./CategoryCard.jsx";

export default function ShopCategories(){
    return(
        <div className="flex flex-col w-full items-center overflow-hidden bg-[#FAFAFA]">
            <div className="flex flex-col w-full max-w-[333px] items-start justify-start gap-[18px] py-[24px] overflow-hidden">
                <div className="flex flex-col w-full max-w-[333px] items-start justify-start gap-[15px] overflow-hidden">
                    <CategoryCard />
                    <CategoryCard />
                    <CategoryCard />
                </div>
                <div className="flex flex-col w-full items-start justify-start gap-[19px] overflow-hidden">
                    <CategoryCard />
                    <CategoryCard />
                </div>
            </div>
        </div>
    )
}