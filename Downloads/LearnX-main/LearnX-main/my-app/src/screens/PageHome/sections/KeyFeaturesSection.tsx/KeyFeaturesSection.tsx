import { type JSX } from "react";
import { Card, CardContent } from "../../../../components/ui/card";

export const KeyFeaturesSection = (): JSX.Element => {
    const features = [
        {
            icon: "/icon-clock-1.svg",
            title: "Học mọi lúc mọi nơi",
            description:
                "Truy cập khóa học 24/7 trên mọi thiết bị, học theo lịch trình riêng của bạn.",
        },
        {
            icon: "/icon-people.svg",
            title: "Giảng viên uy tín",
            description:
                "Đội ngũ chuyên gia hàng đầu với nhiều năm kinh nghiệm thực tế trong ngành.",
        },
        {
            icon: "/icon-medal-0.svg",
            title: "Có chứng chỉ",
            description: "Nhận chứng chỉ sau khi hoàn thành khóa học.",
        },
        {
            icon: "/icon-money.svg",
            title: "Giá cả hợp lý",
            description:
                "Chi phí học tập phù hợp với chất lượng, nhiều ưu đãi và gói học đa dạng.",
        },
    ];

    return (
        <section className="flex flex-col w-full items-center gap-[75px] p-[90px] relative bg-blue-50">
            <div className="flex flex-col w-full max-w-[997px] items-center gap-[25px] relative">
                <h2 className="relative self-stretch mt-[-1.00px] [font-family:'Inter',Helvetica] font-bold text-[#000000] text-5xl text-center tracking-[0] leading-6">
                    Tại sao chọn LearnX?
                </h2>

                <p className="relative self-stretch h-[29px] [font-family:'Inter',Helvetica] font-medium text-[#00000080] text-2xl text-center tracking-[0] leading-[normal]">
                    Chúng tôi cam kết mang đến trải nghiệm học tập tốt nhất với những tính
                    năng vượt trội
                </p>
            </div>

            <div className="flex items-start gap-[29.45px] relative self-stretch w-full justify-center">
                {features.map((feature, index) => (
                    <Card
                        key={index}
                        className="flex-1 max-w-[295px] h-auto rounded-[15.39px] bg-[#ffffff] overflow-hidden"
                    >
                        <CardContent className="flex flex-col items-center gap-[30.79px] px-[20.52px] py-[33.87px]">
                            <div className="relative w-[76.45px] h-[75.94px]">
                                <div className="relative w-[76px] h-[76px]">
                                    <div className="w-[76px] h-[76px] rounded-[15.39px] absolute top-0 left-0 bg-[#0088ff]" />
                                    <img
                                        className="absolute w-[76px] h-[76px] top-0 left-px"
                                        alt={`Icon for ${feature.title}`}
                                        src={feature.icon}
                                    />
                                </div>
                            </div>

                            <h3 className="relative self-stretch h-auto font-semibold text-[#000000] text-[24.6px] text-center [font-family:'Inter',Helvetica] tracking-[0] leading-[normal]">
                                {feature.title}
                            </h3>

                            <p className="h-auto text-[18.5px] relative self-stretch [font-family:'Inter',Helvetica] font-normal text-[#000000] text-center tracking-[0] leading-[normal]">
                                {feature.description}
                            </p>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </section>
    );
};
