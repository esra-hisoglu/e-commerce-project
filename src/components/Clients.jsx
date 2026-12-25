import AWS from "../assets/fa-brands_aws.svg";
import Hooli from "../assets/fa-brands_hooli.svg";
import lyft from "../assets/fa-brands_lyft.svg";
import piedPiperHat from "../assets/fa-brands_pied-piper-hat.svg";
import redditAlien from "../assets/fa-brands_reddit-alien.svg";
import stripe from "../assets/fa-brands_stripe.svg";

export default function Clients(){
    return(
        <div className="w-full overflow-hidden bg-[#FAFAFA] pt-[110px] pb-[111px] lg:py-0">
            <div className="flex flex-col w-full items-start justify-start overflow-hidden lg:max-w-[1050px] lg:items-center lg:mx-auto">
                <div className="flex flex-col w-full items-center gap-[60px] py-[50px] overflow-hidden lg:gap-[30px] lg:flex-row lg:justify-center">
                    <div className="flex flex-col w-[153px] items-center overflow-hidden">
                        <img src={Hooli} alt="Hooli" className="w-[149px] h-[50px] object-contain lg:w-[103px] lg:h-[34px]"/>
                    </div>
                    <div className="flex flex-col w-[146px] items-center overflow-hidden">
                        <img src={lyft} alt="lyft" className="w-[139px] h-[99px] object-contain lg:w-[83px] lg:h-[59px]"/>
                    </div>
                    <div className="flex flex-col w-[152px] items-center overflow-hidden">
                        <img src={piedPiperHat} alt="Pied-Piper-Hat" className="w-[149px] h-[109px] object-contain lg:w-[102px] lg:h-[75px]"/>
                    </div>
                    <div className="flex flex-col w-[149px] items-center overflow-hidden lg:w-[151px]">
                        <img src={stripe} alt="stripe" className="w-[149px] h-[60px] object-contain lg:w-[103px] lg:h-[42px]"/>
                    </div>
                    <div className="flex flex-col w-[151px] items-center overflow-hidden">
                        <img src={AWS} alt="aws" className="w-[153px] h-[92px] object-contain lg:w-[104px] lg:h-[62px]"/>
                    </div>
                    <div className="flex flex-col w-[151px] items-center overflow-hidden">
                        <img src={redditAlien} alt="Reddit-Alien" className="w-[149px] h-[142px] object-contain lg:w-[76px] lg:h-[72px]"/>
                    </div>
                </div>
            </div>
        </div>
    )
}