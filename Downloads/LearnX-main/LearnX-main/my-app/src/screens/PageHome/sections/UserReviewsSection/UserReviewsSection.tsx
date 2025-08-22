import { StarIcon } from "lucide-react";
import { type JSX } from "react";
import { Card, CardContent } from "../../../../components/ui/card";

const reviewsData = [
    {
        id: 1,
        quote:
            "Khóa học React rất chi tiết và dễ hiểu. Giảng viên nhiệt tình, hỗ trợ học viên rất tốt. Sau khóa học tôi đã tự tin ứng tuyển và có được công việc mong muốn.",
        name: "Nguyễn Minh Tuấn",
        position: "Frontend Developer",
        avatar: "/avt.png",
    },
    {
        id: 2,
        quote:
            "Khóa học Digital Marketing cực kỳ thực tế. Tôi đã áp dụng ngay được kiến thức vào công ty và tăng conversion rate lên 40%. Đáng đồng tiền bát gạo!",
        name: "Trần Thị Hương",
        position: "Digital Marketer",
        avatar: "/avt-1.png",
    },
    {
        id: 3,
        quote:
            "Chất lượng khóa học UI/UX vượt ngoài mong đợi. Từ cơ bản đến nâng cao, mọi thứ đều được giải thích rõ ràng. Portfolio của tôi đã thay đổi hoàn toàn.",
        name: "Lê Hoài Nam",
        position: "UI/UX Designer",
        avatar: "/avt-2.png",
    },
    {
        id: 4,
        quote:
            "Khóa học Python & Data Science rất chuyên sâu. Các dự án thực tế giúp tôi hiểu rõ cách áp dụng machine learning vào bài toán thực tế ở công ty.",
        name: "Phạm Văn Đức",
        position: "Data Scientist",
        avatar: "/avt-3.png",
    },
    {
        id: 5,
        quote:
            "Sau 6 tháng học fullstack, tôi đã chuyển từ marketing sang lập trình. Khóa học cung cấp đủ kiến thức từ frontend đến backend, database và deployment.",
        name: "Vũ Thị Mai",
        position: "Full-stack Developer",
        avatar: "/avt-4.png",
    },
    {
        id: 6,
        quote:
            "Khóa học Mobile Development rất comprehensive. Từ React Native đến Flutter, tôi đã phát triển được 3 ứng dụng và có thu nhập thụ động từ App store.",
        name: "Hoàng Minh Khoa",
        position: "Mobile App Developer",
        avatar: "/avt-5.png",
    },
];

export const UserReviewsSection = (): JSX.Element => {
    return (
        <section className="flex flex-col w-full items-center gap-[75px] p-[90px] bg-blue-50">
            <header className="flex flex-col max-w-[997px] items-center gap-[25px]">
                <h2 className="self-stretch h-10 mt-[-1.00px] [font-family:'Inter',Helvetica] font-bold text-[#000000] text-5xl text-center tracking-[0] leading-6">
                    Học viên nói gì về chúng tôi?
                </h2>

                <p className="self-stretch h-[29px] [font-family:'Inter',Helvetica] font-medium text-[#00000080] text-2xl text-center tracking-[0] leading-[normal]">
                    Hàng nghìn học viên đã thay đổi cuộc đời qua các khóa học của LearnX
                </p>
            </header>

            <div className="flex flex-col items-center gap-10">
                <div className="flex items-center gap-10">
                    {reviewsData.slice(0, 3).map((review) => (
                        <Card
                            key={review.id}
                            className="w-[350px] h-[263px] bg-[#ffffff] rounded-xl overflow-hidden border border-solid border-[#d5d5d5]"
                        >
                            <CardContent className="gap-4 px-[25px] py-5 flex flex-col items-start h-full">
                                <img
                                    className="w-10 h-10 object-cover"
                                    alt="Quote image"
                                    src="/quote-image-5.png"
                                />

                                <div className="inline-flex items-center">
                                    {[...Array(5)].map((_, index) => (
                                        <StarIcon
                                            key={index}
                                            className="w-[22px] h-[22px] fill-current text-yellow-400"
                                        />
                                    ))}
                                </div>

                                <p className="self-stretch [font-family:'Inter',Helvetica] font-light text-[#000000] text-xs tracking-[0] leading-4">
                                    "{review.quote}"
                                </p>

                                <div className="flex items-center gap-2.5 self-stretch w-full">
                                    <img className="w-12 h-12" alt="Avatar" src={review.avatar} />

                                    <div className="flex flex-col h-[41px] items-start justify-center gap-[5px] flex-1 grow">
                                        <div className="self-stretch mt-[-1.00px] [font-family:'Inter',Helvetica] font-bold text-[#000000] text-sm tracking-[0] leading-5">
                                            {review.name}
                                        </div>

                                        <div className="self-stretch [font-family:'Inter',Helvetica] font-light text-[#000000] text-xs tracking-[0] leading-4">
                                            {review.position}
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                <div className="flex items-center gap-10">
                    {reviewsData.slice(3, 6).map((review, index) => (
                        <Card
                            key={review.id}
                            className={`${index === 1 ? "w-[321px]" : "w-[350px]"} h-[263px] bg-[#ffffff] rounded-xl overflow-hidden border border-solid border-[#d5d5d5]`}
                        >
                            <CardContent className="gap-4 px-[25px] py-5 flex flex-col items-start h-full">
                                <img
                                    className="w-10 h-10 object-cover"
                                    alt="Quote image"
                                    src="/quote-image-5.png"
                                />

                                <div className="inline-flex items-center">
                                    {[...Array(5)].map((_, starIndex) => (
                                        <StarIcon
                                            key={starIndex}
                                            className="w-[22px] h-[22px] fill-current text-yellow-400"
                                        />
                                    ))}
                                </div>

                                <p className="self-stretch [font-family:'Inter',Helvetica] font-light text-[#000000] text-xs tracking-[0] leading-4">
                                    "{review.quote}"
                                </p>

                                <div className="flex items-center gap-2.5 self-stretch w-full">
                                    <img className="w-12 h-12" alt="Avatar" src={review.avatar} />

                                    <div className="flex flex-col h-[41px] items-start justify-center gap-[5px] flex-1 grow">
                                        <div className="self-stretch mt-[-1.00px] [font-family:'Inter',Helvetica] font-bold text-[#000000] text-sm tracking-[0] leading-5">
                                            {review.name}
                                        </div>

                                        <div className="self-stretch [font-family:'Inter',Helvetica] font-light text-[#000000] text-xs tracking-[0] leading-4">
                                            {review.position}
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
};
