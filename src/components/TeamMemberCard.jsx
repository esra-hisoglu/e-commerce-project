export default function TeamMemberCard({ image, name, job }){
    return(
        <div className="flex flex-col w-full items-start justify-start overflow-hidden rounded-[5px]">
            <div className="w-full h-[333px] overflow-hidden">
                <img src={image} alt={name} className="w-full h-full object-cover" />
            </div>
            <div className="flex flex-col w-full items-start justify-start gap-[10px] py-[15px] overflow-hidden">
                <h5 className="w-fit font-[Montserrat] font-normal text-[20px] leading-[30px] tracking-[0.2px] 
                text-left text-[#252B42]">{name}</h5>
                <h6 className="w-fit font-[Montserrat] font-normal text-[14px] leading-[20px] tracking-[0.2px] 
                text-left text-[#737373]">{job}</h6>
            </div>
        </div>
    )
}