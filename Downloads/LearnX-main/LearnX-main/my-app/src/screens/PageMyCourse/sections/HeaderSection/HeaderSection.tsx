import {
  AwardIcon,
  BellIcon,
  BookOpenIcon,
  BriefcaseIcon,
  ChevronDownIcon,
  HistoryIcon,
  HomeIcon,
  ListIcon,
  LogOutIcon,
  PlayIcon,
  SearchIcon,
  SettingsIcon,
  ShoppingCartIcon,
  UserIcon,
} from "lucide-react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "../../../../components/ui/avatar";
import { Badge } from "../../../../components/ui/badge";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../../../../components/ui/dropdown-menu";
import { Input } from "../../../../components/ui/input";
import type { JSX } from "react";
import { useNavigate } from "react-router-dom";

const sidebarMenuItems = [
  { icon: HomeIcon, label: "Tổng quan", active: false, path: "/" },
  { icon: BookOpenIcon, label: "Khóa học của tôi", active: true, path: "/my-courses" },
  { icon: AwardIcon, label: "Chứng chỉ", active: false, path: "/certificates" },
  { icon: HistoryIcon, label: "Lịch sử mua hàng", active: false, path: "/history" },
  { icon: SettingsIcon, label: "Cài đặt", active: false, path: "/settings" },
];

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

const courseData = Array(10).fill({
  title: "30 ngày với Python Bootcamp",
  instructor: "Huỳnh Sỹ Khang",
  progress: 35,
  image: "/image-9.png",
});

export const HeaderSection = (): JSX.Element => {
  const navigate = useNavigate();
  return (
    <div className="flex items-start justify-between w-full">
      <aside className="flex flex-col w-[254px] h-[861px] items-start gap-5 px-[15px] py-5 bg-[#ffffff] border-r border-[#878787]">
        <div className="flex w-56 h-[46px] items-center justify-center gap-[9.43px] px-[8.72px]">
          <img className="w-[49.38px] h-[46px]" alt="Logo" src="/logo.png" />
          <div className="w-[101.05px] [font-family:'Poppins',Helvetica] font-bold text-[#0088ff] text-[27.6px] tracking-[0] leading-[13.5px]">
            LearnX
          </div>
        </div>

        <nav className="flex flex-col h-[696px] items-start gap-2.5 px-0 py-2.5 w-full ml-[-1.00px] mr-[-1.00px] border-t border-[#d5d5d5]">
          {sidebarMenuItems.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <Button
                key={index}
                variant="ghost"
                className={`w-56 h-10 justify-start gap-2.5 px-[15px] py-2 rounded ${item.active
                  ? "bg-[#0088ff] text-white hover:bg-[#0088ff] hover:text-white"
                  : "text-[#3f3f3f] hover:bg-gray-100"
                  }`}
                onClick={() => navigate(item.path)}   // 👈 thêm ở đây

              >
                <IconComponent className="w-6 h-6" />
                <span className="[font-family:'Inter',Helvetica] font-medium text-base tracking-[0] leading-6 whitespace-nowrap">
                  {item.label}
                </span>
              </Button>
            );
          })}
        </nav>

        <Button className="w-56 h-[33px] gap-2 p-2 bg-red rounded-[10px] hover:bg-red-active">
          <LogOutIcon className="w-6 h-6" />
          <span className="[font-family:'Inter',Helvetica] font-medium text-white text-sm tracking-[0] leading-6 whitespace-nowrap">
            Đăng xuất
          </span>
        </Button>
      </aside>

      <main className="flex flex-col items-start flex-1 overflow-hidden">
        <header className="flex w-full h-[82px] items-center gap-[90px] px-5 py-4 mt-[-1.00px] ml-[-1.00px] mr-[-1.00px] z-[1] bg-[#ffffff] border-b border-[#d5d5d5]">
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

          <div className="flex items-center gap-[60px]">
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

        <section className="flex flex-col h-[779px] items-start px-5 py-[15px] w-full z-0">
          <div className="w-full h-10 z-[1] bg-[#ffffff] rounded-[10px] border-b-2 border-[#0088ff] mb-[15px]">
            <h1 className="pt-1.5 pl-[13px] font-bold text-[#0867c5] text-xl [font-family:'Inter',Helvetica] tracking-[0] leading-6 whitespace-nowrap">
              Khoá học của tôi
            </h1>
          </div>

          <div className="flex flex-wrap h-[724px] items-start gap-[24px_6px] py-[15px] w-full mb-[-15.00px] z-0">
            {courseData.map((course, index) => (
              <Card
                key={index}
                className="inline-flex flex-col items-start bg-white rounded-lg overflow-hidden shadow-[0px_0px_1px_#00000066]"
              >
                <div className="flex h-[154.7px] items-center justify-center gap-2.5 w-full [background:url(/image-9.png)_50%_50%_/_cover]">
                  <Button className="p-2 bg-indigo-opacity-40 rounded-[40px] hover:bg-indigo-opacity-40">
                    <PlayIcon className="w-6 h-6" />
                  </Button>
                </div>

                <CardContent className="flex flex-col items-start gap-[5px] p-2 w-full">
                  <h3 className="[font-family:'Inter',Helvetica] font-bold text-[#0867c5] text-sm tracking-[0] leading-5 whitespace-nowrap">
                    {course.title}
                  </h3>

                  <div className="inline-flex flex-col items-center justify-center">
                    <span className="[font-family:'Inter',Helvetica] font-bold text-black text-sm tracking-[0] leading-5 whitespace-nowrap">
                      {course.instructor}
                    </span>
                    <div className="w-full h-px bg-current" />
                  </div>

                  <div className="inline-flex items-start gap-1">
                    <span className="w-[180px] [font-family:'Inter',Helvetica] font-light text-[#878787] text-[10px] tracking-[0] leading-5">
                      Tiến độ
                    </span>
                    <span className="[font-family:'Inter',Helvetica] font-light text-[#ff0000] text-[10px] tracking-[0] leading-5 whitespace-nowrap">
                      {course.progress}%
                    </span>
                  </div>

                  <div className="flex h-2 items-start w-full rounded-[10px] overflow-hidden">
                    <div className="w-[70px] bg-[#069cff] h-full" />
                    <div className="flex-1 bg-black-opacity-40 h-full" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};
