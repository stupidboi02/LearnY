import {
    ChevronRightIcon,
    FacebookIcon,
    MailIcon,
    MapPinIcon,
    PhoneIcon,
    TwitterIcon,
    YoutubeIcon,
} from "lucide-react";
import { type JSX } from "react";

export const SiteFooterSection = (): JSX.Element => {
    const quickLinks = ["Giới thiệu", "Khóa học", "Giảng viên", "Liên hệ hỗ trợ"];

    const courseCategories = [
        "Lập trình Web",
        "Mobile App",
        "Digital Marketing",
        "UI/UX Design",
        "Data Science",
    ];

    const supportLinks = [
        "Trung tâm hỗ trợ",
        "Chính sách bảo mật",
        "Điều khoản sử dụng",
        "Hoàn tiền",
    ];

    const contactInfo = [
        {
            icon: <MapPinIcon className="w-3.5 h-3.5" />,
            text: "18 P. Viên, Đông Ngạc, Bắc Từ Liêm, Hà Nội",
        },
        {
            icon: <PhoneIcon className="w-3.5 h-3.5" />,
            text: "+84 123 456 789",
        },
        {
            icon: <MailIcon className="w-3.5 h-3.5" />,
            text: "support@learnx.com",
        },
    ];

    const socialIcons = [
        { icon: <FacebookIcon className="w-6 h-6" />, alt: "Facebook" },
        {
            icon: (
                <img className="w-6 h-6" alt="Icon tiktok" src="/icon-tiktok.svg" />
            ),
            alt: "TikTok",
        },
        { icon: <YoutubeIcon className="w-6 h-6" />, alt: "YouTube" },
        { icon: <TwitterIcon className="w-6 h-6" />, alt: "Twitter" },
    ];

    return (
        <footer className="flex flex-wrap h-[405px] items-start gap-[60px_128px] px-8 py-[45px] relative self-stretch w-full bg-[#005199]">
            <div className="flex flex-col w-[356px] items-start gap-[25px] relative">
                <div className="flex w-[191px] items-center gap-[11.1px] relative flex-[0_0_auto] overflow-hidden">
                    <img
                        className="relative w-[58.08px] h-[54.16px]"
                        alt="Logo"
                        src="/logo-2.png"
                    />

                    <div className="w-[122.05px] h-[23.78px] text-[#ffffff] text-[32.5px] leading-[15.9px] relative [font-family:'Poppins',Helvetica] font-bold tracking-[0]">
                        LearnX
                    </div>
                </div>

                <div className="relative w-[258px] [font-family:'Inter',Helvetica] font-normal text-[#ffffff] text-xs tracking-[0] leading-[normal]">
                    Nền tảng học trực tuyến hàng đầu Việt Nam, cung cấp các khóa học chất
                    lượng cao từ các chuyên gia trong ngành.
                </div>

                <div className="flex flex-col items-start gap-2.5 relative self-stretch w-full flex-[0_0_auto]">
                    {contactInfo.map((contact, index) => (
                        <div
                            key={index}
                            className="flex items-end gap-2 relative self-stretch w-full flex-[0_0_auto]"
                        >
                            {contact.icon}
                            <div className="relative w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-normal text-[#ffffff] text-xs text-center tracking-[0] leading-[normal]">
                                {contact.text}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="w-52 gap-3 flex flex-col items-start relative">
                <div className="relative w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-semibold text-[#ffffff] text-base tracking-[0] leading-6 whitespace-nowrap">
                    Liên kết nhanh
                </div>

                <div className="inline-flex flex-col items-start gap-1 p-1 relative flex-[0_0_auto]">
                    {quickLinks.map((link, index) => (
                        <div
                            key={index}
                            className="inline-flex items-center relative flex-[0_0_auto]"
                        >
                            <ChevronRightIcon className="w-4 h-4 text-white" />
                            <div className="relative w-fit mt-[-1.00px] -ml-4 [font-family:'Inter',Helvetica] font-normal text-[#ffffff] text-sm tracking-[0] leading-6 whitespace-nowrap">
                                {link}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="w-[203px] gap-3 flex flex-col items-start relative">
                <div className="relative w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-semibold text-[#ffffff] text-base tracking-[0] leading-6 whitespace-nowrap">
                    Danh mục khóa học
                </div>

                <div className="inline-flex flex-col items-start gap-1 p-1 relative flex-[0_0_auto]">
                    {courseCategories.map((category, index) => (
                        <div
                            key={index}
                            className="inline-flex items-center relative flex-[0_0_auto]"
                        >
                            <ChevronRightIcon className="w-4 h-4 text-white" />
                            <div className="relative w-fit mt-[-1.00px] -ml-4 [font-family:'Inter',Helvetica] font-normal text-[#ffffff] text-sm tracking-[0] leading-6 whitespace-nowrap">
                                {category}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="w-[180px] gap-3 flex flex-col items-start relative">
                <div className="relative w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-semibold text-[#ffffff] text-base tracking-[0] leading-6 whitespace-nowrap">
                    Hỗ trợ
                </div>

                <div className="inline-flex flex-col items-start gap-1 p-1 relative flex-[0_0_auto]">
                    {supportLinks.map((link, index) => (
                        <div
                            key={index}
                            className="inline-flex items-center relative flex-[0_0_auto]"
                        >
                            <ChevronRightIcon className="w-4 h-4 text-white" />
                            <div className="relative w-fit mt-[-1.00px] -ml-4 [font-family:'Inter',Helvetica] font-normal text-[#ffffff] text-sm tracking-[0] leading-6 whitespace-nowrap">
                                {link}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="flex flex-wrap w-[1376px] items-start gap-[12px_0px] relative mb-[-0.16px]">
                <img
                    className="relative w-[1376px] h-[5.5px] mt-[-0.25px]"
                    alt="Line"
                    src="/line-1.svg"
                />

                <div className="relative w-fit [font-family:'Inter',Helvetica] font-normal text-[#ffffff] text-xs tracking-[0] leading-[normal]">
                    Copyright © 2025 Learn Company. All Rights Reserved.
                </div>

                <div className="flex w-[1061px] items-center justify-end gap-3.5 relative">
                    <div className="w-[111px] [font-family:'Inter',Helvetica] font-normal text-[#ffffff] text-xs leading-[normal] relative tracking-[0]">
                        Theo dõi chúng tôi:
                    </div>

                    {socialIcons.map((social, index) => (
                        <div key={index} className="relative">
                            {social.icon}
                        </div>
                    ))}
                </div>
            </div>
        </footer>
    );
};
