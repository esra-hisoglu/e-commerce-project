import ShopTitle from "../components/ShopTitle.jsx";
import ShopCategories from "../components/ShopCategories.jsx";
import ShopFilter from "../components/ShopFilter.jsx";
import ShopProducts from "../components/ShopProducts.jsx";
import Client from "../components/Clients.jsx";

export default function ShopPage(){
    return(
        <div>
            <ShopTitle />
            <ShopCategories />
            <ShopFilter />
            <ShopProducts />
            <Client />
        </div>
    )
}