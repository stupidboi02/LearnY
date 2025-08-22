import {
  BellIcon,
  ChevronDownIcon,
  SearchIcon,
  ShoppingCartIcon,
  UserIcon,
  BriefcaseIcon,
  ListIcon,
  SettingsIcon,
  LogOutIcon,
} from "lucide-react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "../../../../components/ui/avatar";
import { Badge } from "../../../../components/ui/badge";
import { Button } from "../../../../components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../../../../components/ui/dropdown-menu";
import { Input } from "../../../../components/ui/input";
import type { JSX } from "react";

const topNavItems = [
  { label: "Khóa học", active: true },
  { label: "Tin tức", active: false },
];

const userMenuItems = [
  { icon: UserIcon, label: "Thông tin cá nhân" },
  { icon: BriefcaseIcon, label: "Lịch sử mua hàng" },
  { icon: ListIcon, label: "Khoá học của tôi" },
  { icon: SettingsIcon, label: "Cài đặt" },
  { icon: null, label: "Point: 500" },
];

export const HeaderSection = (): JSX.Element => {
  return (
    <header className="flex w-full h-[82px] items-center gap-[90px] px-5 py-4 bg-[#ffffff] border-b border-[#d5d5d5]">
      <div className="flex w-56 h-[46px] items-center justify-center gap-[9.43px] px-[8.72px]">
        <img className="w-[49.38px] h-[46px]" alt="Logo" src="/logo.png" />
        <div className="w-[101.05px] [font-family:'Poppins',Helvetica] font-bold text-[#0088ff] text-[27.6px] tracking-[0] leading-[13.5px]">
          LearnX
        </div>
      </div>

      <div className="flex w-[400px] items-start flex-col">
        <div className="flex items-center justify-between px-4 py-2 w-full bg-[#ffffff] rounded-3xl border border-[#878787]">
          <Input
            placeholder="Nhập từ khoá tìm kiếm..."
            className="w-[245px] border-0 bg-transparent [font-family:'Inter',Helvetica] font-light text-[#d5d5d5] text-base focus-visible:ring-0 focus-visible:ring-offset-0"
          />
          <SearchIcon className="w-6 h-6 text-gray-400" />
        </div>
      </div>

      <nav className="flex items-center gap-8">
        {topNavItems.map((item, index) => (
          <Button
            key={index}
            variant="ghost"
            className={`flex-col h-auto p-0 ${item.active ? "text-[#3f3f3f]" : "text-[#3f3f3f]"
              }`}
          >
            <span className="[font-family:'Inter',Helvetica] font-medium text-sm tracking-[0] leading-5 whitespace-nowrap">
              {item.label}
            </span>
            {item.active && <div className="w-full h-px bg-current mt-1" />}
          </Button>
        ))}
      </nav>

      <div className="flex items-center gap-[60px] ml-auto">
        <div className="flex gap-[20px]">
          <div className="relative">
            <Button
              variant="outline"
              size="icon"
              className="w-10 h-10 bg-[#ffffff] rounded-[10px] border border-[#d5d5d5]"
            >
              <BellIcon className="w-6 h-6" />
            </Button>
            <Badge className="absolute -top-1 -right-1 w-[18px] h-[18px] bg-red text-blue-50 text-[13px] rounded-full flex items-center justify-center p-0">
              2
            </Badge>
          </div>

          <div className="relative">
            <Button
              variant="outline"
              size="icon"
              className="w-10 h-10 bg-[#ffffff] rounded-[10px] border border-[#d5d5d5]"
            >
              <ShoppingCartIcon className="w-6 h-6" />
            </Button>
            <Badge className="absolute -top-1 -right-1 w-[18px] h-[18px] bg-red text-blue-50 text-[13px] rounded-full flex items-center justify-center p-0">
              2
            </Badge>
          </div>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className="flex items-center gap-2 p-2 h-auto"
            >
              <Avatar className="w-10 h-10">
                <AvatarImage src="/avatar.svg" alt="Avatar" />
                <AvatarFallback>TQ</AvatarFallback>
              </Avatar>
              <div className="flex flex-col items-start">
                <span className="[font-family:'Inter',Helvetica] font-light text-black text-xs tracking-[0] leading-4">
                  Xin chào,
                </span>
                <span className="[font-family:'Inter',Helvetica] font-bold text-indigo text-sm tracking-[0] leading-5 whitespace-nowrap">
                  Trần Đức Quyết
                </span>
              </div>
              <ChevronDownIcon className="w-[7.59px] h-[13.33px]" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-[179px] bg-[#ffffff] rounded-lg border border-[#d5d5d566] shadow-[1px_1px_2px_#d3d3d3]">
            {userMenuItems.map((item, index) => {
              const IconComponent = item.icon;
              return (
                <DropdownMenuItem
                  key={index}
                  className="flex items-center gap-2 px-2 py-1"
                >
                  {IconComponent && <IconComponent className="w-5 h-5" />}
                  <span className="[font-family:'Inter',Helvetica] font-normal text-black text-sm tracking-[0] leading-6 whitespace-nowrap">
                    {item.label}
                  </span>
                </DropdownMenuItem>
              );
            })}
            <DropdownMenuSeparator />
            <DropdownMenuItem className="flex items-center gap-2 px-2 py-1">
              <LogOutIcon className="w-5 h-5" />
              <span className="[font-family:'Inter',Helvetica] font-normal text-black text-sm tracking-[0] leading-6 whitespace-nowrap">
                Đăng xuất
              </span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
};