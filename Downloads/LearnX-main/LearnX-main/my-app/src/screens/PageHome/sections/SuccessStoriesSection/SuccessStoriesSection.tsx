import { type JSX } from "react";

export const SuccessStoriesSection = (): JSX.Element => {
    const images = [
        {
            src: "/image-13.png",
            className: "w-[233px] h-[292px] top-0 left-0",
            alt: "Image",
        },
        {
            src: "/image-14.png",
            className: "w-[201px] h-[234px] top-[3px] left-[245px]",
            alt: "Image",
        },
        {
            src: "/image-15.png",
            className: "w-[234px] h-[175px] top-[319px] left-0",
            alt: "Image",
        },
        {
            src: "/image-16.png",
            className: "w-[201px] h-[255px] top-[267px] left-[246px]",
            alt: "Image",
        },
    ];

    return (
        <section className="inline-flex flex-col items-start gap-2.5 p-[90px] relative flex-[0_0_auto] bg-[#ffffff]">
            <div className="inline-flex items-center gap-[60px] relative flex-[0_0_auto]">
                <div className="relative w-[446.12px] h-[522px]">
                    {images.map((image, index) => (
                        <img
                            key={index}
                            className={`${image.className} absolute rounded-[10px] object-cover`}
                            alt={image.alt}
                            src={image.src}
                        />
                    ))}
                </div>

                <div className="flex flex-col w-[754.44px] items-center justify-center gap-[25px] relative">
                    <div className="flex flex-col w-[707px] items-center gap-[25px] relative flex-[0_0_auto]">
                        <div className="flex w-[411px] items-center justify-center gap-[24.18px] relative flex-[0_0_auto]">
                            <img
                                className="relative w-[126.56px] h-[118px]"
                                alt="Logo"
                                src="/logo-1.png"
                            />

                            <div className="w-[259.02px] text-[#0088ff] text-[70.8px] leading-[34.5px] relative [font-family:'Poppins',Helvetica] font-bold tracking-[0]">
                                LearnX
                            </div>
                        </div>

                        <h2 className="relative self-stretch h-[30px] [font-family:'Inter',Helvetica] font-semibold text-[#000000] text-2xl text-center tracking-[0] leading-[normal]">
                            Hành trình học tập bắt đầu từ bạn
                        </h2>
                    </div>

                    <p className="relative self-stretch h-[207px] [font-family:'Inter',Helvetica] font-light text-[#000000] text-[19px] text-justify tracking-[0] leading-[normal]">
                        LearnX ra đời với một ước mơ giản dị: biến mọi nơi trở thành lớp
                        học, biến mọi người trở thành người học chủ động. <br />
                        Chúng tôi hiểu rằng, mỗi người đều có nhịp độ riêng, mục tiêu riêng
                        và hành trình học tập không giống nhau. Vậy nên LearnX không chỉ là
                        một website học trực tuyến, mà là người bạn đồng hành – nơi bạn có
                        thể chọn khóa học phù hợp, học theo cách của mình, và tiến bộ mỗi
                        ngày một cách tự nhiên nhất.
                        <br />
                        Dù bạn đang muốn nâng cấp kỹ năng, tìm một hướng đi mới, hay đơn
                        giản chỉ là theo đuổi đam mê – LearnX luôn sẵn sàng, 24/7, để cùng
                        bạn mở ra cánh cửa tri thức và bứt phá giới hạn bản thân.
                    </p>
                </div>
            </div>
        </section>
    );
};
