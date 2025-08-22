import { ChevronDownIcon, ClockIcon } from "lucide-react";
import { type JSX } from "react";
import { Badge } from "../../../../components/ui/badge";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";

export const LatestNewsSection = (): JSX.Element => {
    const categoryFilters = [
        "Workshop",
        "Hội thảo",
        "Mẹo và kỹ năng học tập",
        "Khuyến mãi",
        "Sự kiện",
        "Khóa học mới",
        "Chứng chỉ",
        "Cộng đồng",
        "Thông báo",
    ];

    const paginationDots = [
        { active: true },
        { active: false },
        { active: false },
        { active: false },
    ];

    const smallNewsCards = [
        {
            backgroundImage: "url(..//card-blog-newest-1.png)",
            label: "Công nghệ thông tin",
            date: "04/02/2025",
            title: "Dự báo 10 xu hướng công nghệ chiến lược hàng đầu năm 2025",
        },
        {
            backgroundImage: "url(..//card-blog-newest-2.png)",
            label: "Chia sẻ kiến thức",
            date: "04/02/2025",
            title: "Dự báo 10 xu hướng công nghệ chiến lược hàng đầu năm 2025",
        },
    ];

    return (
        <section className="flex flex-col w-full items-center gap-[75px] p-[90px] bg-[#ffffff]">
            <header className="w-[210px] h-10 [font-family:'Inter',Helvetica] font-bold text-[#000000] text-5xl text-center tracking-[0] leading-6">
                Tin tức
            </header>

            <div className="flex items-start gap-[22.29px] w-full max-w-[1260px]">
                <div className="flex flex-col w-[629.74px] items-start gap-[11.15px]">
                    <div className="flex flex-col w-[629.74px] items-center gap-[8.92px]">
                        <Card className="w-[629.74px] h-[401.25px] border-[1.11px] border-solid border-[#d5d5d5] rounded-[13.38px] overflow-hidden">
                            <CardContent className="p-0 h-full bg-[linear-gradient(180deg,rgba(31,27,77,0)_0%,rgba(31,27,77,0.8)_100%),url(..//card-blog-newest.png)_50%_50%_/_cover] flex flex-col justify-between">
                                <div className="flex items-start">
                                    <div className="relative">
                                        <Badge className="bg-[#0088ff] text-[#ffffff] text-[11.1px] [font-family:'Poppins',Helvetica] font-normal px-[8.92px] py-[4.46px] gap-[11.15px] z-[1] h-auto">
                                            Tin mới nhất
                                        </Badge>
                                        <img
                                            className="absolute top-0 right-[-33.44px] w-[33.44px] h-[25.64px] z-0"
                                            alt="After label image"
                                            src="/-after-label---image-.svg"
                                        />
                                    </div>
                                </div>

                                <div className="flex flex-col items-start gap-[4.46px] p-[13.38px]">
                                    <div className="flex items-center gap-[4.46px]">
                                        <ClockIcon className="w-[17.83px] h-[17.83px] text-white" />
                                        <span className="[font-family:'Inter',Helvetica] font-light text-[#ffffff] text-[11.1px] tracking-[0] leading-[normal] whitespace-nowrap">
                                            04/02/2025
                                        </span>
                                    </div>

                                    <h3 className="[font-family:'Inter',Helvetica] font-semibold text-white text-[22.3px] tracking-[0] leading-[26.8px]">
                                        Những kĩ năng cần biết để trang bị trước khi đi làm ở công
                                        ty của ngành CNTT
                                    </h3>
                                </div>
                            </CardContent>
                        </Card>

                        <div className="flex items-start gap-[4.46px] p-[4.46px]">
                            {paginationDots.map((dot, index) => (
                                <div
                                    key={index}
                                    className={`${dot.active
                                            ? "w-[26.75px] h-[8.92px] bg-[#0867c5]"
                                            : "w-[8.92px] h-[8.92px] bg-white border-[1.11px] border-solid border-[#005199]"
                                        } rounded-[4.46px]`}
                                />
                            ))}
                        </div>
                    </div>
                </div>

                <div className="w-[615.25px] h-[428px] flex flex-col justify-between py-[26.75px]">
                    <div className="grid grid-cols-3 gap-[4px] gap-x-[26.75px] h-[114px] items-center">
                        {categoryFilters.map((filter, index) => (
                            <Button
                                key={index}
                                variant="ghost"
                                className="flex items-center gap-[8.92px] px-[16.72px] py-[4.46px] rounded-[4.46px] h-auto justify-start"
                            >
                                <span className="[font-family:'Inter',Helvetica] font-normal text-[#005199] text-[15.6px] tracking-[0] leading-[26.8px] whitespace-nowrap">
                                    {filter}
                                </span>
                                <ChevronDownIcon className="w-[13.38px] h-[13.38px] text-[#005199]" />
                            </Button>
                        ))}
                    </div>

                    <div className="flex items-start gap-[22.29px]">
                        {smallNewsCards.map((card, index) => (
                            <Card
                                key={index}
                                className="w-[296.48px] h-[217.34px] border-[1.11px] border-solid border-[#d5d5d5] rounded-[13.38px] overflow-hidden"
                            >
                                <CardContent className="p-0 h-full bg-[linear-gradient(180deg,rgba(31,27,77,0)_0%,rgba(31,27,77,0.8)_100%),${card.backgroundImage}_50%_50%_/_cover] flex flex-col justify-between">
                                    <div className="flex items-start">
                                        <div className="relative">
                                            <Badge className="bg-[#0088ff] text-[#ffffff] text-[11.1px] [font-family:'Poppins',Helvetica] font-normal px-[8.92px] py-[4.46px] gap-[11.15px] z-[1] h-auto">
                                                {card.label}
                                            </Badge>
                                            <img
                                                className="absolute top-0 right-[-33.44px] w-[33.44px] h-[25.64px] z-0"
                                                alt="After label image"
                                                src="/-after-label---image-.svg"
                                            />
                                        </div>
                                    </div>

                                    <div className="flex flex-col items-start gap-[4.46px] p-[13.38px]">
                                        <div className="flex items-center gap-[4.46px]">
                                            <ClockIcon className="w-[17.83px] h-[17.83px] text-white" />
                                            <span className="[font-family:'Inter',Helvetica] font-light text-[#ffffff] text-[11.1px] tracking-[0] leading-[normal] whitespace-nowrap">
                                                {card.date}
                                            </span>
                                        </div>

                                        <h4 className="[font-family:'Inter',Helvetica] font-bold text-white text-[15.6px] tracking-[0] leading-[22.3px]">
                                            {card.title}
                                        </h4>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};
