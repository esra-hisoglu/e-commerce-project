import men from '../assets/men.jpg';
import women from '../assets/women.jpg';
import accessories from '../assets/accessories.jpg';
import kids from '../assets/kids.jpg';

export default function ShopCards() {
    return (
        <div className="flex flex-col w-full bg-[#FAFAFA] items-center">
            <div className="flex flex-col w-full max-w-[333px] gap-[48px] py-[80px] lg:items-center lg:max-w-[1050px]">
                <div className="flex flex-col items-center text-center w-full gap-[10px] lg:max-w-[607px]">
                    <h3 className="font-[Montserrat] font-bold text-[24px] leading-[32px] text-[#252B42] tracking-[0.1px]">EDITOR'S PICK</h3>
                    <p className="text-[#737373] font-normal font-[Montserrat] text-[14px] leading-[20px] tracking-[0.2px]">Problems trying to resolve <br className="lg:hidden" /> the conflict between.</p>
                </div>
                <div className="flex flex-col lg:flex-row w-full max-w-[325px] lg:max-w-[1050px] gap-[30px]">
                    <div className="flex flex-col w-full max-w-[325px] gap-[30px] lg:max-w-[510px]">
                        <div className="relative w-full max-w-[324px] h-[500px] overflow-hidden lg:max-w-[510px]">
                            <img src={women} alt="men" className="w-full h-full object-cover" />
                            <div className="w-[170px] h-[48px] bg-white absolute left-[31px] bottom-[26px] flex justify-center items-center">
                                <span className="font-[Montserrat] font-bold text-[16px] leading-[24px] tracking-[0.1px] text-[#252B42]">MEN</span>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col w-full max-w-[325px] gap-[30px] lg:max-w-[240px]">
                        <div className="relative w-full max-w-[324px] h-[500px] overflow-hidden lg:max-w-[240px]">
                            <img src={men} alt="men" className="w-full h-full object-cover" />
                            <div className="w-[136px] h-[48px] bg-white absolute lg:left-[21px] left-[63.5px] bottom-[18px] flex justify-center items-center">
                                <span className="font-[Montserrat] font-bold text-[16px] leading-[24px] tracking-[0.1px] text-[#252B42]">WOMEN</span>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col w-full max-w-[325px] gap-[16px] lg:max-w-[240px]">
                        <div className="relative w-full max-w-[325px] h-[242px] overflow-hidden lg:max-w-[240px] lg:h-[242px]">
                            <img src={accessories} alt="accessories" className="w-full h-full object-cover" />
                            <div className="w-[170px] h-[48px] bg-white absolute left-[14px] bottom-[23px] flex justify-center items-center">
                                <span className="font-[Montserrat] font-bold text-[16px] leading-[24px] tracking-[0.1px] text-[#252B42]">ACCESSORIES</span>
                            </div>
                        </div>
                        <div className="relative w-full max-w-[325px] h-[242px] overflow-hidden lg:max-w-[240px] lg:h-[242px]">
                            <img src={kids} alt="kids" className="w-full h-full object-cover" />
                            <div className="w-[120px] h-[48px] bg-white absolute left-[18px] bottom-[18px] flex justify-center items-center">
                                <span className="font-[Montserrat] font-bold text-[16px] leading-[24px] tracking-[0.1px] text-[#252B42]">KIDS</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}