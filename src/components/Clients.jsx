import AWS from "../assets/fa-brands_aws.svg";
import Hooli from "../assets/fa-brands_hooli.svg";
import lyft from "../assets/fa-brands_lyft.svg";
import piedPiperHat from "../assets/fa-brands_pied-piper-hat.svg";
import redditAlien from "../assets/fa-brands_reddit-alien.svg";
import stripe from "../assets/fa-brands_stripe.svg";

export default function Clients(){
    return(
        <div className="w-full overflow-hidden bg-[#FAFAFA] pt-[110px] pb-[111px]">
            <div className="flex flex-col w-full items-start justify-start overflow-hidden">
                <div className="flex flex-col w-full items-center gap-[60px] py-[50px] overflow-hidden">
                    <div className="flex flex-col w-[153px] items-center overflow-hidden">
                        <img src={Hooli} alt="Hooli" className="w-[149px] h-[50px] object-contain"/>
                    </div>
                    <div className="flex flex-col w-[146px] items-center overflow-hidden">
                        <img src={lyft} alt="lyft" className="w-[139px] h-[99px] object-contain"/>
                    </div>
                    <div className="flex flex-col w-[152px] items-center overflow-hidden">
                        <img src={piedPiperHat} alt="Pied-Piper-Hat" className="w-[149px] h-[109px] object-contain"/>
                    </div>
                    <div className="flex flex-col w-[149px] items-center overflow-hidden">
                        <img src={stripe} alt="stripe" className="w-[149px] h-[60px] object-contain"/>
                    </div>
                    <div className="flex flex-col w-[151px] items-center overflow-hidden">
                        <img src={AWS} alt="aws" className="w-[153px] h-[92px] object-contain"/>
                    </div>
                    <div className="flex flex-col w-[151px] items-center overflow-hidden">
                        <img src={redditAlien} alt="Reddit-Alien" className="w-[149px] h-[142px] object-contain"/>
                    </div>
                </div>
            </div>
        </div>
    )
}