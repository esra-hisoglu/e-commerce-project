
import {
  Search,
  ShoppingCart,
  ListSortDescending,
  Phone,
  Mail,
  ChevronDown,
  User,
  Heart
} from "lucide-react";

import {
  FaInstagram,
  FaFacebook,
  FaYoutube,
  FaTwitter
} from "react-icons/fa";

import { Link, useLocation } from "react-router-dom";

function Header() {
  const location = useLocation();
  const isShopPage = location.pathname === "/shop" || location.pathname === "/product";

  return (
    <header className="flex flex-col bg-white">

      {/* Desktop Top Bar */}
      <div className="hidden lg:flex justify-between bg-[#252B42] h-[58px] text-white items-center">

        <div className="flex justify-between items-center gap-10">
          <div className="flex justify-between items-center gap-2">
            <Phone />
            <h6>(225) 555-0118</h6>
          </div>

          <div className="flex justify-between items-center gap-2">
            <Mail />
            <p>michelle.rivera@example.com</p>
          </div>
        </div>

        <div>
          <h6>Follow Us and get a chance to win 80% off</h6>
        </div>

        <div className="flex justify-between items-center gap-10">
          <div>
            <h6>Follow us: </h6>
          </div>

          <div className="flex justify-between items-center gap-2">
            <FaInstagram />
            <FaYoutube />
            <FaFacebook />
            <FaTwitter />
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="flex flex-wrap lg:flex-nowrap justify-between items-start lg:items-center gap-10">

        {/* Logo */}
        <div className="order-1 ml-[35px] mt-[23px] lg:ml-[38px] lg:mt-[12px] lg:mb-[8px]">
          <h3 className="font-[Montserrat] font-bold text-2xl leading-8 tracking-[0.1px] text-[#252B42]">
            Bandage
          </h3>
        </div>

        {/* Header Icons */}
        <div className="order-2 lg:order-3 lg:flex justify-between items-center gap-5 mr-[45px] mt-[23px] lg:mr-[16px] lg:mt-[2px] lg:mb-[21px]">

          {/* Desktop Login / Register */}
          <div className="hidden lg:flex items-center flex-row text-[#23A6F0] w-[166px] h-[54px] gap-[5px] px-[15px] py-[15px]">
            <User className="w-[12px] h-[12px]" />

            <a
              href="/login"
              className="font-[Montserrat] font-bold w-[119px] h-[24px] whitespace-nowrap"
            >
              Login / Register
            </a>
          </div>

          <div className="flex items-center gap-5 lg:gap-[5px]">

            <Search
              className={`w-6 h-6 text-[#252B42] lg:text-[#23A6F0] lg:w-[16px] lg:h-[16px] ${isShopPage ? "hidden lg:block" : ""
                }`}
            />

            <ShoppingCart
              className={`w-6 h-[22.4px] text-[#252B42] lg:text-[#23A6F0] lg:w-[15px] lg:h-[15px] ${isShopPage ? "hidden lg:block" : ""
                }`}
            />

            <span className="hidden lg:block lg:text-[#23A6F0] lg:text-xs lg:h-[16px]">
              1
            </span>

            <ListSortDescending className="lg:hidden w-6 h-[13.71px] text-[#252B42] -scale-x-100" />

            <Heart className="hidden lg:block lg:text-[#23A6F0] lg:w-[16px] lg:h-[15px]" />

            <span className="hidden lg:block lg:text-[#23A6F0] lg:text-xs lg:h-[16px]">
              1
            </span>
          </div>
        </div>

        {/* Navigation */}
        <div className="order-3 w-full lg:order-2 lg:w-auto">

          <nav className="flex flex-col lg:flex-row items-center gap-[30px] lg:gap-[15px] font-[Montserrat] font-normal text-[30px] leading-[45px] tracking-[0.2px] text-[#737373] lg:font-bold lg:text-[14px] lg:leading-[24px]">

            <Link
              to="/"
              className={isShopPage ? "text-[#252B42] lg:text-[#737373]" : ""}
            >
              Home
            </Link>

            {!isShopPage && (
              <Link to="/shop" className="lg:hidden">
                Product
              </Link>
            )}

            {!isShopPage && (
              <a href="/pricing" className="lg:hidden">
                Pricing
              </a>
            )}

            <Link
              to="/shop"
              className={`items-center ${isShopPage ? "flex" : "hidden lg:flex"
                }`}
            >
              Shop
              <ChevronDown className="hidden lg:block" />
            </Link>

            <a
              href="/about"
              className={isShopPage ? "block" : "hidden lg:block"}
            >
              About
            </a>

            <a
              href="/blog"
              className={isShopPage ? "block" : "hidden lg:block"}
            >
              Blog
            </a>

            <Link to="/contact">Contact</Link>

            <a
              href="/pages"
              className={isShopPage ? "block" : "hidden lg:block"}
            >
              Pages
            </a>

          </nav>

          {/* ShopPage Mobile Icons */}
          {isShopPage && (
            <div className="flex flex-col items-center gap-[30px] mt-[30px] pb-[30px] text-[#23A6F0] lg:hidden">

              {/* Login / Register */}
              <div className="flex flex-row items-center gap-[5px]">
                <User className="w-6 h-6" />

                <a
                  href="/login"
                  className="font-[Montserrat] font-normal text-[30px] leading-[45px] tracking-[0.2px]"
                >
                  Login / Register
                </a>
              </div>

              {/* Search */}
              <Search className="w-7 h-7" />

              {/* Shopping Cart */}
              <div className="flex flex-row items-center gap-[5px]">
                <ShoppingCart className="w-7 h-7" />

                <span className="font-[Montserrat] text-[16px]">
                  1
                </span>
              </div>

              {/* Favorites */}
              <div className="flex flex-row items-center gap-[5px]">
                <Heart className="w-7 h-7" />

                <span className="font-[Montserrat] text-[16px]">
                  1
                </span>
              </div>

            </div>
          )}

        </div>
      </div>
    </header>
  );
}

export default Header;
