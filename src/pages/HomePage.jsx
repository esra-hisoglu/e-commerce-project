import Slider from '../components/Slider';
import ShopCards from '../components/ShopCards';
import BestSellerProducts from '../components/BestSellerProducts';
import ProductSlider from '../components/ProductSlider';
import NeuralUniverse from '../components/NeuralUniverse';
import FeaturedPosts from '../components/FeaturedPosts';

export default function HomePage() {
    return (
        <div>
            <Slider />
            <ShopCards />
            <BestSellerProducts />
            <ProductSlider />
            <NeuralUniverse />
            <FeaturedPosts />
        </div>
    );
}