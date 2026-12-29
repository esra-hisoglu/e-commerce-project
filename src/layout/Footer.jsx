import { FaInstagram, FaFacebook, FaTwitter } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function Footer() {
    return (
        <footer className="flex flex-col w-full overflow-hidden bg-white">
            <div className="flex flex-col w-full items-center overflow-hidden bg-[#FAFAFA]">
                <div className="flex flex-col w-full max-w-[325px] py-[40px] items-start overflow-hidden lg:max-w-[1050px]">
                    <div className="flex flex-col items-center gap-[11.5px] overflow-hidden lg:flex-row lg:w-full lg:justify-between lg:gap-0">
                        <div className="flex flex-row items-center justify-start w-[236px] h-[58px] overflow-hidden">
                            <h3 className="font-[Montserrat] font-bold text-[24px] leading-[32px] tracking-[0.1px] text-[#252B42]">
                                Bandage</h3>
                        </div>
                        <div className="flex flex-row w-[243px] items-center justify-start gap-[20px] overflow-hidden lg:w-[236px] lg:justify-center">
                            <FaFacebook className="w-[24px] h-[24px] text-[#23A6F0]" />
                            <FaInstagram className="w-[24px] h-[24px] text-[#23A6F0]" />
                            <FaTwitter className="w-[24px] h-[19.76px] text-[#23A6F0]" />
                        </div>
                    </div>
                </div>
            </div>
            <div className="flex flex-col w-full items-center bg-white overflow-hidden">
                <div className="flex flex-col w-full max-w-[321px] py-[70px] items-start overflow-hidden lg:max-w-[1050px] lg:py-[50px]">
                    <div className="flex flex-col items-start justify-start gap-[30px] overflow-hidden lg:flex-row">
                        <div className="flex flex-col w-[148px] items-start justify-start gap-[20px] overflow-hidden">
                            <h5 className="font-[Montserrat] font-bold text-[16px] leading-[24px] tracking-[0.1px] text-[#252B42]">
                                Company Info</h5>
                            <div className="flex flex-col items-start justify-start gap-[10px]">
                                <a href="" className="font-[Montserrat] font-bold text-[14px] leading-[24px] tracking-[0.2px] text-[#737373]">
                                    About Us</a>
                                <Link to="/team" className="font-[Montserrat] font-bold text-[14px] leading-[24px] tracking-[0.2px] text-[#737373]">
                                    Our Team</Link>
                                <a href="" className="font-[Montserrat] font-bold text-[14px] leading-[24px] tracking-[0.2px] text-[#737373]">
                                    Carrier</a>
                                <a href="" className="font-[Montserrat] font-bold text-[14px] leading-[24px] tracking-[0.2px] text-[#737373]">
                                    We are hiring</a>
                                <a href="" className="font-[Montserrat] font-bold text-[14px] leading-[24px] tracking-[0.2px] text-[#737373]">
                                    Blog</a>
                            </div>
                        </div>
                        <div className="flex flex-col w-[152px] items-start justify-start gap-[20px] overflow-hidden">
                            <h5 className="font-[Montserrat] font-bold text-[16px] leading-[24px] tracking-[0.1px] text-[#252B42]">
                                Legal</h5>
                            <div className="flex flex-col items-start justify-start gap-[10px]">
                                <a href="" className="font-[Montserrat] font-bold text-[14px] leading-[24px] tracking-[0.2px] text-[#737373]">
                                    About Us</a>
                                <a href="" className="font-[Montserrat] font-bold text-[14px] leading-[24px] tracking-[0.2px] text-[#737373]">
                                    Carrier</a>
                                <a href="" className="font-[Montserrat] font-bold text-[14px] leading-[24px] tracking-[0.2px] text-[#737373]">
                                    We are hiring</a>
                                <a href="" className="font-[Montserrat] font-bold text-[14px] leading-[24px] tracking-[0.2px] text-[#737373]">
                                    Blog</a>
                            </div>
                        </div>
                        <div className="flex flex-col w-[148px] items-start justify-start gap-[20px] overflow-hidden">
                            <h5 className="font-[Montserrat] font-bold text-[16px] leading-[24px] tracking-[0.1px] text-[#252B42]">
                                Features</h5>
                            <div className="flex flex-col items-start justify-start gap-[10px]">
                                <a href="" className="font-[Montserrat] font-bold text-[14px] leading-[24px] tracking-[0.2px] text-[#737373]">
                                    Business Marketing</a>
                                <a href="" className="font-[Montserrat] font-bold text-[14px] leading-[24px] tracking-[0.2px] text-[#737373]">
                                    User Analytic</a>
                                <a href="" className="font-[Montserrat] font-bold text-[14px] leading-[24px] tracking-[0.2px] text-[#737373]">
                                    Live Chat</a>
                                <a href="" className="font-[Montserrat] font-bold text-[14px] leading-[24px] tracking-[0.2px] text-[#737373]">
                                    Unlimited Support</a>
                            </div>
                        </div>
                        <div className="flex flex-col w-[152px] items-start justify-start gap-[20px] overflow-hidden">
                            <h5 className="font-[Montserrat] font-bold text-[16px] leading-[24px] tracking-[0.1px] text-[#252B42]">
                                Resources</h5>
                            <div className="flex flex-col items-start justify-start gap-[10px]">
                                <a href="" className="font-[Montserrat] font-bold text-[14px] leading-[24px] tracking-[0.2px] text-[#737373]">
                                    IOS & Android</a>
                                <a href="" className="font-[Montserrat] font-bold text-[14px] leading-[24px] tracking-[0.2px] text-[#737373]">
                                    Watch a Demo</a>
                                <a href="" className="font-[Montserrat] font-bold text-[14px] leading-[24px] tracking-[0.2px] text-[#737373]">
                                    Customers</a>
                                <a href="" className="font-[Montserrat] font-bold text-[14px] leading-[24px] tracking-[0.2px] text-[#737373]">
                                    API</a>
                            </div>
                        </div>
                        <div className="flex flex-col w-[321px] items-start justify-start gap-[20px] overflow-hidden">
                            <h5 className="font-[Montserrat] font-bold text-[16px] leading-[24px] tracking-[0.1px] text-[#252B42]">
                                Get In Touch</h5>
                            <div className="w-[321px] h-[87px]">
                                <div className="flex flex-row items-center justify-between w-full max-w-[321px] h-[58px] rounded-[5px] 
                                    bg-[#F9F9F9] border-[#E5E5E5] border-[1px] overflow-hidden">
                                    <input type="email" placeholder="Your Email" className="flex-1 min-w-0 pl-[20px] text-[#737373] 
                                        placeholder:text-[#737373] h-full font-[Montserrat] font-normal text-[14px] leading-[28px] tracking-[0.2px] bg-transparent" />
                                    <button className="w-[117px] h-[58px] bg-[#23A6F0] overflow-hidden font-[Montserrat] font-normal text-[14px]
                                         leading-[28px] tracking-[0.2px] text-[#FFFFFF] shrink-0">
                                        Subscribe</button>
                                </div>
                                <p className="font-[Montserrat] font-normal text-[12px] leading-[28px] tracking-[0.2px] text-[#737373]">
                                    Lore imp sum dolor Amit</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="flex flex-col w-full items-center overflow-hidden bg-[#FAFAFA]">
                <div className="flex flex-col items-center w-full py-[25px] overflow-hidden lg:max-w-[1050px] lg:items-start">
                    <div className="flex flex-row w-full max-w-[413px] items-center justify-start overflow-hidden lg:max-w-[600px]">
                        <div className="flex flex-col w-full items-center overflow-hidden lg:items-start">
                            <h6 className="font-[Montserrat] font-bold text-[14px] leading-[24px] text-center 
                                        tracking-[0.2px] text-[#737373]">Made With Love By <br className="lg:hidden" />
                                Finland All Right Reserved</h6>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}