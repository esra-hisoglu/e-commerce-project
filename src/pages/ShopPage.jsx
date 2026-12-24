import ShopTitle from "../components/ShopTitle.jsx";
import ShopCategories from "../components/ShopCategories.jsx";
import ShopFilter from "../components/ShopFilter.jsx";
import ShopProducts from "../components/ShopProducts.jsx";

export default function ShopPage(){
    return(
        <div>
            <ShopTitle />
            <ShopCategories />
            <ShopFilter />
            <ShopProducts />
        </div>
    )
}