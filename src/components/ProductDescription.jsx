import unsplash from "../assets/unsplash_QANOF9iJlFs.png";
import arrowRight from "../assets/icn arrow-right icn-xs.png";

export default function ProductDescription() {
    const listItems = [
    "the quick fox jumps over the lazy dog",
    "the quick fox jumps over the lazy dog",
    "the quick fox jumps over the lazy dog",
    "the quick fox jumps over the lazy dog"
    ];
    return (
        <div className="w-full overflow-hidden bg-[#FFFFFF]">
            <div className="w-full pt-[10px] pb-[9px] lg:overflow-hidden lg:pb-[4px]">
                <nav className="mx-auto w-full max-w-[372px] overflow-hidden lg:max-w-[1051px]">
                    <ul className="flex flex-row items-start justify-start lg:justify-center">
                        <li className="px-[6px] py-[24px] text-center w-[98px] h-[72px] shrink-0 overflow-hidden font-[Montserrat] font-semibold text-[14px] leading-[24px] tracking-[0.2px] text-[#737373] underline lg:no-underline lg:px-[24px] lg:w-[134px] lg:overflow-visible">Description</li>
                        <li className="px-[2.5px] py-[24px] text-center w-[177px] h-[72px] shrink-0 overflow-hidden font-[Montserrat] font-bold text-[14px] leading-[24px] tracking-[0.2px] text-[#737373] lg:w-[220px] lg:px-[24px] lg:overflow-visible">Additional Information</li>
                        <li className="pl-[12px] py-[24px] whitespace-nowrap text-center w-[110px] h-[72px] shrink-0 overflow-hidden font-[Montserrat] font-bold text-[14px] leading-[24px] tracking-[0.2px] text-[#737373] lg:w-[138px] lg:px-[24px] lg:overflow-visible lg:flex lg:flex-row lg:items-center lg:justify-center lg:gap-[8px]">Reviews <span className="text-[#23856D]">(0)</span></li>
                    </ul>
                </nav>
                <hr className="hidden lg:block w-full max-w-[1049px] mx-auto border-t-[1px] border-[#ECECEC] mt-[4px]" />
            </div>
            <div className="mx-auto flex flex-col w-full max-w-[332px] items-center justify-start gap-[80px] pt-[24px] pb-[20px] overflow-hidden lg:max-w-[1056px] lg:gap-[30px] lg:pb-[13px] lg:overflow-visible lg:mt-[17px]">
                <div className="flex flex-col w-full items-start justify-start gap-[30px] lg:flex-row">
                    <div className="flex flex-col w-full items-start justify-start overflow-hidden lg:max-w-[332px]">
                        <div className="relative w-[337px] h-[292px] rounded-[9px] overflow-hidden lg:h-[392px]">
                            <div className="absolute left-[3px] top-0 w-[325px] h-[282px] rounded-[5.62px] bg-[#C4C4C4]/20 lg:h-[382px]" />
                            <img src={unsplash} alt="Modern dining room interior" className="absolute left-0 top-0 w-[321px] h-[271px] rounded-[5.39px] object-cover lg:w-[316px] lg:h-[372px]" />
                        </div>
                    </div>
                    <div className="flex flex-col w-full items-start justify-start overflow-hidden lg:max-w-[332px]">
                        <div className="flex flex-col w-full items-start justify-start gap-[30px] py-[25px] overflow-hidden rounded-[9px] lg:pt-0">
                            <h5 className="w-fit font-[Montserrat] font-bold text-[24px] leading-[32px] tracking-[0.1px] text-left text-[#252B42]">
                                the quick fox jumps over</h5>
                            <div className="flex flex-col w-full gap-[20px] font-[Montserrat] font-normal text-[14px] leading-[20px] tracking-[0.2px] text-[#737373]">
                                <p>
                                    Met minim Mollie non desert Alamo est sit cliquey dolor do met sent. RELIT official consequent door ENIM RELIT Mollie. Excitation venial consequent sent nostrum met.
                                </p>
                                <p>
                                    Met minim Mollie non desert Alamo est sit cliquey dolor do met sent. RELIT official consequent door ENIM RELIT Mollie. Excitation venial consequent sent nostrum met.
                                </p>
                                <p>
                                    Met minim Mollie non desert Alamo est sit cliquey dolor do met sent. RELIT official consequent door ENIM RELIT Mollie. Excitation venial consequent sent nostrum met.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col w-full items-start justify-start overflow-hidden lg:max-w-[332px]">
                        <div className="flex flex-col w-full items-start justify-start gap-[30px] overflow-hidden rounded-[9px]">
                            <h5 className="w-fit font-[Montserrat] font-bold text-[24px] leading-[32px] tracking-[0.1px] text-left text-[#252B42]">
                                the quick fox jumps over</h5>
                            <ul className="flex flex-col w-fit items-start justify-start gap-[10px]">
                                {listItems.map((item, index) => (
                                <li key={index} className="flex flex-row w-fit items-start justify-start gap-[20px] overflow-hidden">
                                    <img src={arrowRight} alt="" className="w-[9px] h-[16px] object-contain shrink-0" />
                                    <span className="w-fit font-[Montserrat] font-bold text-[14px] leading-[24px] tracking-[0.2px] text-left text-[#737373]">
                                        {item}</span>
                                </li>
                                ))}
                            </ul>
                        </div>
                        <div className="flex flex-col w-full items-start justify-start gap-[30px] pt-[25px] overflow-hidden rounded-[9px]">
                            <h5 className="w-fit font-[Montserrat] font-bold text-[24px] leading-[32px] tracking-[0.1px] text-left text-[#252B42]">
                                the quick fox jumps over</h5>
                            <ul className="flex flex-col w-fit items-start justify-start gap-[10px]">
                                {listItems.slice(0,3).map((item, index) => (
                                <li key={index} className="flex flex-row w-fit items-start justify-start gap-[20px] overflow-hidden">
                                    <img src={arrowRight} alt="" className="w-[9px] h-[16px] object-contain shrink-0" />
                                    <span className="w-fit font-[Montserrat] font-bold text-[14px] leading-[24px] tracking-[0.2px] text-left text-[#737373]">
                                        {item}</span>
                                </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}