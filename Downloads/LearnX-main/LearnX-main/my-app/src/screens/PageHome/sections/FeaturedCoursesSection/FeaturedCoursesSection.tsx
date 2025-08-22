import {
    ChevronLeftIcon,
    ChevronRightIcon,
    ShoppingCartIcon,
    StarIcon, // Added StarIcon
} from "lucide-react";
import { type JSX } from "react";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";

const coursesData = [
    {
        id: 1,
        title: "30 ngày với Python Boothcamp",
        instructor: "AI Coding",
        originalPrice: "799.000",
        discountedPrice: "229.000",
        rating: "4.9",
        reviewCount: "(12,713)",
        image: "/image.png",
    },
    {
        id: 2,
        title: "AWS Cloud cho Beginners",
        instructor: "Linh Nguyen",
        originalPrice: "1.700.000",
        discountedPrice: "299.000",
        rating: "5.0",
        reviewCount: "(4,199)",
        image: "/image-1.png",
    },
    {
        id: 3,
        title: "Full-Stack Web Development Bootcamp",
        instructor: "Dr.Angela Yu, Dev & Lead Intructo...",
        originalPrice: "1.600.000",
        discountedPrice: "229.000",
        rating: "4.8",
        reviewCount: "(529,112)",
        image: "/image-2.png",
    },
    {
        id: 4,
        title: "Microsoft Excel: Công thức và Hàm nâng cao",
        instructor: "Maven Analytics, Chris Dutton",
        originalPrice: "1.300.000",
        discountedPrice: "229.000",
        rating: "4.7",
        reviewCount: "(98,412)",
        image: "/image-3.png",
    },
    {
        id: 5,
        title: "Viết ứng dụng bán hàng với Java Springboot/API và Angular",
        instructor: "Nguyen Duc Hoang",
        originalPrice: "1.600.000",
        discountedPrice: "229.000",
        rating: "4.7",
        reviewCount: "(2,251)",
        image: "/image-4.png",
    },
    {
        id: 6,
        title: "React Ultimate - ReactJS cơ bản từ A đến Z cho Beginners",
        instructor: "Hỏi dân IT & Eric",
        originalPrice: "1.800.000",
        discountedPrice: "599.000",
        rating: "4.7",
        reviewCount: "(11,141)",
        image: "/image-5.png",
    },
    {
        id: 7,
        title: "Nhập môn AI tạo sinh (Các thắc mắc thường gặp về GenAI)",
        instructor: "Thanh Nguyen",
        originalPrice: "799.000",
        discountedPrice: "229.000",
        rating: "4.7",
        reviewCount: "(2,333)",
        image: "/image-6.png",
    },
    {
        id: 8,
        title: "DevOps trên AWS cho Beginners",
        instructor: "Linh Nguyen",
        originalPrice: "1.400.000",
        discountedPrice: "229.000",
        rating: "4.7",
        reviewCount: "(591)",
        image: "/image-7.png",
    },
    {
        id: 9,
        title: "Thành thạo Docker - Kubernetes trong 8 giờ - 2024",
        instructor: "Hiep Nguyen",
        originalPrice: "1.500.000",
        discountedPrice: "229.000",
        rating: "4.6",
        reviewCount: "(1,542)",
        image: "/image-8.png",
    },
    {
        id: 10,
        title: "Thiết kế Excel Dashboard Báo Cáo Trực Quan (Pivot & Query)",
        instructor: "Thành Nguyễn Thế, Cô Giang XCel",
        originalPrice: "949.000",
        discountedPrice: "299.000",
        rating: "4.8",
        reviewCount: "(133)",
        image: "/image-9.png",
    },
    {
        id: 11,
        title: "Thiết Kế Slide Powerpoint Doanh Nghiệp Và Ngân Hàng",
        instructor: "Thành Nguyễn Thế",
        originalPrice: "1.200.000",
        discountedPrice: "229.000",
        rating: "4.8",
        reviewCount: "(262)",
        image: "/image-10.png",
    },
    {
        id: 12,
        title: "Business Analysis thực chiến cho người mới - Tiếng Việt",
        instructor: "Lê Thị Bích Thuận",
        originalPrice: "1.250.000",
        discountedPrice: "229.000",
        rating: "4.7",
        reviewCount: "(327)",
        image: "/image-11.png",
    },
];

export const FeaturedCoursesSection = (): JSX.Element => {
    // Function to render star icons based on rating
    const renderStars = (rating: string) => {
        const ratingValue = parseFloat(rating);
        const fullStars = Math.floor(ratingValue);
        const hasHalfStar = ratingValue % 1 >= 0.5;
        const stars = [];

        // Add full stars
        for (let i = 0; i < fullStars; i++) {
            stars.push(
                <StarIcon
                    key={`full-${i}`}
                    className="w-[12.38px] h-[12.38px] fill-current text-yellow-400"
                    fill="currentColor"
                    stroke="currentColor"
                />
            );
        }

        // Add half star if applicable
        if (hasHalfStar && fullStars < 5) {
            stars.push(
                <StarIcon
                    key="half"
                    className="w-[12.38px] h-[12.38px] fill-current text-yellow-400"
                    fill="none"
                    stroke="currentColor"
                />
            );
        }

        // Add empty stars to complete 5 stars
        while (stars.length < 5) {
            stars.push(
                <StarIcon
                    key={`empty-${stars.length}`}
                    className="w-[12.38px] h-[12.38px] fill-current text-yellow-400"
                    fill="none"
                    stroke="currentColor"
                />
            );
        }

        return stars;
    };

    return (
        <section className="flex flex-col w-full items-center gap-[27px] pt-[90px] pb-10 px-[90px] bg-[#ffffff]">
            <header className="flex flex-col items-start gap-[25px] w-full">
                <h2 className="w-full h-10 [font-family:'Inter',Helvetica] font-bold text-[#000000] text-5xl text-center tracking-[0] leading-6">
                    Khóa học nổi bật
                </h2>

                <p className="w-full h-[29px] [font-family:'Inter',Helvetica] font-medium text-[#00000080] text-2xl text-center tracking-[0] leading-[normal]">
                    Các khóa học được yêu thích nhất với đánh giá cao từ học viên
                </p>
            </header>

            <div className="flex flex-col w-full max-w-[1140px] items-start gap-2.5">
                <div className="flex h-9 items-start justify-end gap-1 w-full">
                    <Button
                        variant="ghost"
                        size="icon"
                        className="inline-flex items-center p-2 rounded-[100px] opacity-50 h-auto"
                        disabled
                    >
                        <ChevronLeftIcon className="w-6 h-6" />
                    </Button>

                    <Button
                        variant="ghost"
                        size="icon"
                        className="inline-flex items-center p-2 rounded-[100px] h-auto"
                    >
                        <ChevronRightIcon className="w-6 h-6" />
                    </Button>
                </div>

                <div className="w-full h-[395px] overflow-hidden overflow-x-scroll">
                    <div className="flex items-start gap-5 w-[3460px]">
                        {coursesData.map((course) => (
                            <Card
                                key={course.id}
                                className="w-[270px] h-[369px] flex flex-col bg-[#ffffff] rounded-xl overflow-hidden border border-solid border-[#d5d5d5]"
                            >
                                <img
                                    className="w-full h-40 object-cover"
                                    alt="Course image"
                                    src={course.image}
                                />

                                <CardContent className="flex flex-col gap-[21px] p-3 flex-1">
                                    <h3 className="[font-family:'Inter',Helvetica] font-semibold text-black text-base leading-6 tracking-[0]">
                                        {course.title}
                                    </h3>

                                    <p className="[font-family:'Inter',Helvetica] font-light text-black text-xs tracking-[0] leading-4">
                                        {course.instructor}
                                    </p>

                                    <div className="flex flex-col gap-px">
                                        <div className="flex items-start gap-[3px]">
                                            <span className="[font-family:'Inter',Helvetica] font-normal text-black text-sm tracking-[0] leading-[normal] line-through">
                                                {course.originalPrice}
                                            </span>
                                            <span className="[font-family:'Inter',Helvetica] font-normal text-[#000000] text-sm tracking-[0] leading-[normal] underline">
                                                đ
                                            </span>
                                        </div>

                                        <div className="flex items-center gap-[3px]">
                                            <span className="[font-family:'Inter',Helvetica] font-semibold text-black text-base tracking-[0] leading-6 whitespace-nowrap">
                                                {course.discountedPrice}
                                            </span>
                                            <span className="[font-family:'Inter',Helvetica] font-semibold text-[#000000] text-base tracking-[0] leading-[normal] underline whitespace-nowrap">
                                                đ
                                            </span>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <div className="flex gap-1 flex-1 items-center">
                                            <span className="[font-family:'Inter',Helvetica] font-light text-black text-xs tracking-[0] leading-4 whitespace-nowrap">
                                                {course.rating}
                                            </span>

                                            <div className="inline-flex items-center">
                                                {renderStars(course.rating)}
                                            </div>

                                            <span className="[font-family:'Inter',Helvetica] font-light text-black text-xs tracking-[0] leading-4 whitespace-nowrap">
                                                {course.reviewCount}
                                            </span>
                                        </div>

                                        <Button
                                            size="icon"
                                            className="inline-flex items-center justify-center gap-2 p-2 bg-[#0088ff] rounded-lg h-auto hover:bg-[#0077dd]"
                                        >
                                            <ShoppingCartIcon className="w-6 h-6" />
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </div>

            <Button className="flex w-32 items-center justify-center px-6 py-3 bg-[#0088ff] rounded-[10px] h-auto hover:bg-[#0077dd]">
                <span className="[font-family:'Inter',Helvetica] font-semibold text-[#ffffff] text-sm leading-5 whitespace-nowrap tracking-[0]">
                    Xem thêm
                </span>
            </Button>
        </section>
    );
};