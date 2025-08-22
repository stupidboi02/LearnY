import { type JSX } from "react";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";

export const HeroSection = (): JSX.Element => {
    return (
        <section className="relative w-full h-[678px] bg-[linear-gradient(180deg,rgba(0,136,255,1)_0%,rgba(6,94,172,1)_100%)]">
            <div className="container mx-auto px-4 h-full">
                <div className="flex items-center justify-between h-full">
                    <div className="flex-1 max-w-[600px]">
                        <h1 className="font-bold text-[80px] [font-family:'Inter',Helvetica] tracking-[0] leading-[normal] mb-6">
                            <span className="text-[#ffffff]">Học </span>
                            <span className="text-[#fff81a]">mọi lúc, mọi nơi</span>
                        </h1>

                        <h2 className="[font-family:'Inter',Helvetica] font-bold text-[#ffffff] text-[80px] tracking-[0] leading-[normal] mb-8">
                            với LearnX
                        </h2>

                        <p className="[font-family:'Inter',Helvetica] font-normal text-[#ffffff] text-lg tracking-[0] leading-[normal] mb-12 max-w-[495px]">
                            Khóa học chất lượng từ chuyên gia hàng đầu. Nâng cao kỹ năng và
                            phát triển sự nghiệp của bạn với hơn 1000+ khóa học đa dạng.
                        </p>

                        <Button className="bg-[#ffffff] text-[#0088ff] hover:bg-gray-100 rounded-[13.28px] px-8 py-4 h-auto">
                            <span className="[font-family:'Inter',Helvetica] font-semibold text-[18.6px] leading-[26.6px]">
                                Đăng ký ngay
                            </span>
                        </Button>
                    </div>

                    <div className="flex-1 flex justify-center items-center relative">
                        <div className="relative w-[562px] h-[567px]">
                            <img
                                className="absolute w-[517px] h-[390px] top-[93px] left-[45px]"
                                alt="Vector"
                                src="/vector-6.svg"
                            />

                            <img
                                className="absolute w-[346px] h-[486px] top-[81px] left-[118px] object-cover"
                                alt="Actor"
                                src="/actor.png"
                            />

                            <Card className="absolute w-[198px] h-[194px] top-[54px] left-5 rotate-[-13.35deg] bg-[#ffffff] rounded-[97px] border-0">
                                <CardContent className="p-0 h-full flex flex-col justify-center">
                                    <div className="absolute top-[60px] left-[22px] [font-family:'Inter',Helvetica] font-semibold text-[#005199] text-[23.6px] tracking-[0] leading-[26.6px] whitespace-nowrap">
                                        Học linh hoạt
                                    </div>
                                    <div className="absolute top-[107px] left-12 [font-family:'Inter',Helvetica] font-semibold text-[#005199] text-[43.6px] tracking-[0] leading-[26.6px] whitespace-nowrap">
                                        24/7
                                    </div>
                                </CardContent>
                            </Card>

                            <Card className="absolute w-40 h-[157px] top-0 left-[404px] bg-[url(/vector.svg)] bg-[100%_100%] border-0">
                                <CardContent className="p-0 h-full flex items-center justify-center">
                                    <div className="w-36 [font-family:'Inter',Helvetica] font-semibold text-[#005199] text-[21px] text-center tracking-[0] leading-[26.6px]">
                                        Chứng chỉ sau khóa học
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
