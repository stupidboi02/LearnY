import type { JSX } from "react";
import { Separator } from "../../../../components/ui/separator";

export const FooterSection = (): JSX.Element => {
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
      icon: "/icon-address.svg",
      text: "18 P. Viên, Đông Ngạc, Bắc Từ Liêm, Hà Nội",
    },
    {
      icon: "/icon-phone.svg",
      text: "+84 123 456 789",
    },
    {
      icon: "/icon-mail.svg",
      text: "support@learnx.com",
    },
  ];

  const socialIcons = [
    { src: "/icon-fb.svg", alt: "Icon FB" },
    { src: "/icon-tiktok.svg", alt: "Icon tiktok" },
    { src: "/icon-youtube.svg", alt: "Icon youtube" },
    { src: "/icon-x.svg", alt: "Icon x" },
  ];

  return (
    <footer className="flex flex-wrap w-full items-start gap-[60px_128px] px-8 py-[45px] relative bg-[#005199]">
      <div className="flex flex-col w-[356px] items-start gap-[25px] relative">
        <div className="flex w-[191px] items-center gap-[11.1px] relative flex-[0_0_auto] overflow-hidden">
          <img
            className="relative w-[58.08px] h-[54.16px]"
            alt="Logo"
            src="/logo-1.png"
          />
          <div className="relative w-[122.05px] h-[23.78px] [font-family:'Poppins',Helvetica] font-bold text-[#ffffff] text-[32.5px] tracking-[0] leading-[15.9px]">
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
              <img
                className="relative w-3.5 h-3.5"
                alt={contact.icon.split("/")[1].split(".")[0]}
                src={contact.icon}
              />
              <div className="relative w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-normal text-[#ffffff] text-xs text-center tracking-[0] leading-[normal]">
                {contact.text}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col w-52 items-start gap-3 relative">
        <div className="relative w-fit mt-[-1.00px] font-semibold text-[#ffffff] text-base [font-family:'Inter',Helvetica] tracking-[0] leading-6 whitespace-nowrap">
          Liên kết nhanh
        </div>

        <div className="inline-flex flex-col items-start gap-1 p-1 relative flex-[0_0_auto]">
          {quickLinks.map((link, index) => (
            <div
              key={index}
              className="inline-flex items-center relative flex-[0_0_auto]"
            >
              <div className="relative w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-normal text-[#ffffff] text-sm tracking-[0] leading-6 whitespace-nowrap">
                {link}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="w-[203px] flex flex-col items-start gap-3 relative">
        <div className="relative w-fit mt-[-1.00px] font-semibold text-[#ffffff] text-base [font-family:'Inter',Helvetica] tracking-[0] leading-6 whitespace-nowrap">
          Danh mục khóa học
        </div>

        <div className="gap-1 p-1 inline-flex flex-col items-start relative flex-[0_0_auto]">
          {courseCategories.map((category, index) => (
            <div
              key={index}
              className="inline-flex items-center relative flex-[0_0_auto]"
            >
              <div className="relative w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-normal text-[#ffffff] text-sm tracking-[0] leading-6 whitespace-nowrap">
                {category}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="w-[180px] flex flex-col items-start gap-3 relative">
        <div className="relative w-fit mt-[-1.00px] font-semibold text-[#ffffff] text-base [font-family:'Inter',Helvetica] tracking-[0] leading-6 whitespace-nowrap">
          Hỗ trợ
        </div>

        <div className="gap-1 p-1 inline-flex flex-col items-start relative flex-[0_0_auto]">
          {supportLinks.map((link, index) => (
            <div
              key={index}
              className="inline-flex items-center relative flex-[0_0_auto]"
            >
              <div className="relative w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-normal text-[#ffffff] text-sm tracking-[0] leading-6 whitespace-nowrap">
                {link}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap w-full items-start gap-[12px_0px] relative mb-[-22.16px]">
        <Separator className="w-full h-[5.5px] mt-[-0.25px] bg-white/20" />

        <div className="relative w-fit [font-family:'Inter',Helvetica] font-normal text-[#ffffff] text-xs tracking-[0] leading-[normal]">
          Copyright © 2025 Learn Company. All Rights Reserved.
        </div>

        <div className="flex w-full items-center justify-end gap-3.5 relative">
          <div className="relative w-[111px] [font-family:'Inter',Helvetica] font-normal text-[#ffffff] text-xs tracking-[0] leading-[normal]">
            Theo dõi chúng tôi:
          </div>

          {socialIcons.map((icon, index) => (
            <img
              key={index}
              className="relative w-6 h-6"
              alt={icon.alt}
              src={icon.src}
            />
          ))}
        </div>
      </div>
    </footer>
  );
};
