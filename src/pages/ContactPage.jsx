import {
    FaTwitter,
    FaFacebookSquare,
    FaInstagram,
    FaLinkedin
} from "react-icons/fa";

export default function ContactPage(){
    return(
        <div className="w-full overflow-hidden bg-white">
            <div className="flex flex-col w-full max-w-[287px] items-center justify-start gap-[96px] py-[112px] overflow-hidden mx-auto lg:max-w-[1050px]">
                <div className="flex flex-col w-full items-center justify-start gap-[36px] lg:max-w-[607px]">
                    <div className="flex flex-col w-full items-center justify-start gap-[30px] overflow-hidden">
                        <h2 className="w-full max-w-[264px] font-[Montserrat] font-bold text-[40px] leading-[50px] tracking-[0.2px] text-center text-[#252B42] lg:max-w-[479px]">
                            Get answers <br className="lg:hidden" /> to all your <br /> questions.</h2>
                        <p className="w-full font-[Montserrat] font-normal text-[20px] leading-[30px] tracking-[0.2px] text-center text-[#737373]">
                            Problems trying to resolve <br className="lg:hidden" /> the conflict between the <br className="lg:hidden" /> two major realms of <br className="lg:hidden" /> Classical physics:</p>
                        <button className="flex flex-col w-fit items-center justify-start gap-[10px] px-[40px] py-[15px] overflow-hidden rounded-[5px] 
                        bg-[#23A6F0] font-[Montserrat] font-bold text-[14px] leading-[22px] tracking-[0.2px] text-center text-[#FFFFFF]">
                            CONTACT OUR COMPANY</button>
                        <div className="flex flex-row w-fit items-start justify-start gap-[34px] p-[10px] overflow-hidden">
                            <FaTwitter className="w-[30px] h-[24.49px] text-[#BDBDBD] shrink-0" />
                            <FaFacebookSquare className="w-[30px] h-[30px] text-[#BDBDBD] shrink-0" />
                            <FaInstagram className="w-[30px] h-[30px] text-[#BDBDBD] shrink-0" />
                            <FaLinkedin className="w-[30px] h-[29.88px] text-[#BDBDBD] shrink-0" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}