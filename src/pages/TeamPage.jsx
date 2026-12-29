import TeamMemberCard from "../components/TeamMemberCard";
import teamUser1 from "../assets/team-3-user-1.jpg";
import teamUser2 from "../assets/team-3-user-2.jpg";
import teamUser3 from "../assets/team-3-user-3.jpg";
import teamUser4 from "../assets/team-3-user-4.jpg";
import teamUser5 from "../assets/team-3-user-5.jpg";
import teamUser6 from "../assets/team-3-user-6.jpg";
import teamUser7 from "../assets/team-3-user-7.jpg";
import teamUser8 from "../assets/team-3-user-8.jpg";

const teamMembers = [
    {
        id: 1,
        image: teamUser1,
        name: "Dilay Polat",
        job: "Full Stack Developer"
    },
    {
        id: 2,
        image: teamUser2,
        name: "Esra Hisoğlu",
        job: "Full Stack Developer"
    },
    {
        id: 3,
        image: teamUser3,
        name: "Şuheda Göçmen",
        job: "Full Stack Developer"
    },
    {
        id: 4,
        image: teamUser4,
        name: "Gökhan Özdemir",
        job: "Project Manager"
    },
    {
        id: 5,
        image: teamUser5,
        name: "Çelikhan Çelik",
        job: "Full Stack Developer"
    },
    {
        id: 6,
        image: teamUser6,
        name: "Gözde Aybey",
        job: "Full Stack Developer"
    },
    {
        id: 7,
        image: teamUser7,
        name: "Emre Şahiner",
        job: "Project Manager"
    },
    {
        id: 8,
        image: teamUser8,
        name: "Sıla Demirezen",
        job: "Full Stack Developer"
    }
];

export default function TeamPage() {
    return (
        <div className="w-full overflow-hidden bg-[#FAFAFA]">
            <div className="flex flex-col w-full max-w-[361px] items-center justify-start gap-[60px] py-[45px] overflow-hidden mx-auto mt-[30px] lg:max-w-[1050px] lg:gap-[48px] lg:py-[112px] lg:mt-0 lg:overflow-visible">
                <div className="flex flex-col w-full max-w-[310px] items-center justify-start overflow-hidden lg:max-w-[864px]">
                    <div className="flex flex-col w-full max-w-[302px] items-center justify-start gap-[10px] overflow-hidden lg:max-w-[864px]">
                        <h2 className="w-[315px] shrink-0 font-[Montserrat] font-bold text-[40px] leading-[50px] tracking-[0.2px] text-center text-[#252B42] lg:w-fit lg:text-left">
                            Meet Our <br className="lg:hidden" /> Team</h2>
                        <p className="w-full max-w-[289px] font-[Montserrat] font-normal text-[14px] leading-[20px] tracking-[0.2px] text-center text-[#737373] lg:max-w-[469px]">
                            Problems trying to resolve <br className="lg:hidden" /> the conflict between <br className="hidden lg:block" /> the two major <br className="lg:hidden" /> realms of Classical physics: <br className="lg:hidden" /> Newtonian mechanics</p>
                    </div>
                </div>
                <div className="flex flex-col w-full max-w-[241px] items-start justify-start gap-[30px] lg:flex-row lg:max-w-[1049px]">
                    {teamMembers.slice(0, 4).map((member) => (
                        <div
                            key={member.id}
                            className="flex flex-col w-full max-w-[238px] items-center justify-start"
                        >
                            <TeamMemberCard
                                image={member.image}
                                name={member.name}
                                job={member.job}
                            />
                        </div>
                    ))}
                </div>
                <div className="flex flex-col w-full max-w-[241px] items-start justify-start gap-[30px] lg:flex-row lg:max-w-[1049px]">
                    {teamMembers.slice(4, 8).map((member) => (
                        <div
                            key={member.id}
                            className="flex flex-col w-full max-w-[238px] items-center justify-start"
                        >
                            <TeamMemberCard
                                image={member.image}
                                name={member.name}
                                job={member.job}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}