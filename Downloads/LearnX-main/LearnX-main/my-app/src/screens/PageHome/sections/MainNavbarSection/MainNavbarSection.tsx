import { SearchIcon, UserIcon } from "lucide-react";
import { type JSX } from "react";
import { Link } from "react-router-dom";
import { Button } from "../../../../components/ui/button";
import { Input } from "../../../../components/ui/input";

export const MainNavbarSection = (): JSX.Element => {
    const navigationItems = [
        { label: "Khóa học", href: "#" },
        { label: "Tin tức", href: "#" },
        { label: "Giới thiệu", href: "#" },
        { label: "Tư vấn", href: "#" },
    ];

    return (
        <nav className="flex w-full items-center justify-between px-5 py-[17px] relative bg-[#ffffff] shadow-[0px_4px_10px_#0000001a]">
            <Link
                className="flex w-[180.56px] items-center justify-center gap-[10.67px] relative overflow-hidden"
                to="/page-u124-home"
            >
                <img
                    className="relative w-[55.73px] h-[52.06px]"
                    alt="Logo"
                    src="/logo.png"
                />

                <div className="relative w-[114.28px] [font-family:'Poppins',Helvetica] font-bold text-[#0088ff] text-[31.2px] tracking-[0] leading-[15.2px]">
                    LearnX
                </div>
            </Link>

            <div className="flex w-[400px] items-start flex-col relative">
                <div className="flex items-center justify-between px-4 py-2 relative self-stretch w-full flex-[0_0_auto] bg-[#ffffff] rounded-3xl overflow-hidden border border-solid border-[#878787]">
                    <Input
                        className="flex-1 border-0 bg-transparent p-0 [font-family:'Inter',Helvetica] font-light text-[#d5d5d5] text-base tracking-[0] leading-4 placeholder:text-[#d5d5d5] focus-visible:ring-0 focus-visible:ring-offset-0"
                        placeholder="Nhập từ khoá tìm kiếm..."
                        defaultValue=""
                    />
                    <SearchIcon className="w-6 h-6 text-gray-400" />
                </div>
            </div>

            {navigationItems.map((item, index) => (
                <div
                    key={index}
                    className="inline-flex items-center justify-center flex-[0_0_auto] flex-col relative"
                >
                    <div className="w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-medium text-[#3f3f3f] text-sm leading-5 whitespace-nowrap relative tracking-[0]">
                        {item.label}
                    </div>
                </div>
            ))}

            <Button className="flex w-[151px] items-center justify-center gap-[6.97px] p-[9.29px] bg-[#0088ff] rounded-[11.61px] relative h-auto hover:bg-[#0077dd]">
                <UserIcon className="w-[27.87px] h-[27.87px] text-white" />
                <div className="relative w-fit mt-[-1.16px] [font-family:'Inter',Helvetica] font-normal text-white text-[16.3px] tracking-[0] leading-[27.9px] whitespace-nowrap">
                    Đăng nhập
                </div>
            </Button>
        </nav>
    );
};
