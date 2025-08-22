import {
  ChevronLeftIcon,
  PlayIcon,
  PauseIcon,
  Volume2Icon,
  MaximizeIcon,
  SettingsIcon,
  CheckIcon,
  ClockIcon,
  BookOpenIcon,
} from "lucide-react";
import { useState, type JSX } from "react";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";
import { Progress } from "../../../../components/ui/progress";

const lessonData = [
  {
    id: 1,
    title: "Giới thiệu về Python",
    duration: "15:30",
    completed: true,
    current: false,
  },
  {
    id: 2,
    title: "Cài đặt môi trường Python",
    duration: "12:45",
    completed: true,
    current: false,
  },
  {
    id: 3,
    title: "Biến và kiểu dữ liệu",
    duration: "18:20",
    completed: false,
    current: true,
  },
  {
    id: 4,
    title: "Cấu trúc điều khiển",
    duration: "22:15",
    completed: false,
    current: false,
  },
  {
    id: 5,
    title: "Hàm trong Python",
    duration: "25:30",
    completed: false,
    current: false,
  },
  {
    id: 6,
    title: "Xử lý ngoại lệ",
    duration: "16:45",
    completed: false,
    current: false,
  },
];

export const MainContentSection = (): JSX.Element => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration] = useState(1098); // 18:18 in seconds

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="flex w-full flex-1 bg-white">
      {/* Main Video Content */}
      <div className="flex-1 flex flex-col">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 px-6 py-4 border-b border-gray-200">
          <Button variant="ghost" size="sm" className="p-1">
            <ChevronLeftIcon className="w-4 h-4" />
          </Button>
          <span className="text-sm text-gray-600">Khóa học của tôi</span>
          <span className="text-sm text-gray-400">/</span>
          <span className="text-sm font-medium text-gray-900">
            30 ngày với Python Bootcamp
          </span>
        </div>

        {/* Video Player */}
        <div className="relative bg-black aspect-video">
          <div className="absolute inset-0 flex items-center justify-center">
            <img
              src="/image-9.png"
              alt="Video thumbnail"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black bg-opacity-30" />

            {/* Play/Pause Button */}
            <Button
              onClick={() => setIsPlaying(!isPlaying)}
              className="absolute w-16 h-16 rounded-full bg-white bg-opacity-20 hover:bg-opacity-30 backdrop-blur-sm"
            >
              {isPlaying ? (
                <PauseIcon className="w-8 h-8 text-white" />
              ) : (
                <PlayIcon className="w-8 h-8 text-white ml-1" />
              )}
            </Button>
          </div>

          {/* Video Controls */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
            <div className="flex items-center gap-4">
              <Button
                onClick={() => setIsPlaying(!isPlaying)}
                variant="ghost"
                size="sm"
                className="text-white hover:bg-white hover:bg-opacity-20"
              >
                {isPlaying ? (
                  <PauseIcon className="w-5 h-5" />
                ) : (
                  <PlayIcon className="w-5 h-5" />
                )}
              </Button>

              <div className="flex items-center gap-2 flex-1">
                <span className="text-white text-sm">
                  {formatTime(currentTime)}
                </span>
                <Progress
                  value={(currentTime / duration) * 100}
                  className="flex-1 h-1 bg-white bg-opacity-30"
                />
                <span className="text-white text-sm">
                  {formatTime(duration)}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-white hover:bg-white hover:bg-opacity-20"
                >
                  <Volume2Icon className="w-5 h-5" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-white hover:bg-white hover:bg-opacity-20"
                >
                  <SettingsIcon className="w-5 h-5" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-white hover:bg-white hover:bg-opacity-20"
                >
                  <MaximizeIcon className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Course Info */}
        <div className="p-6 border-b border-gray-200">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            30 ngày với Python Bootcamp
          </h1>
          <p className="text-gray-600 mb-4">
            Khóa học Python từ cơ bản đến nâng cao, giúp bạn thành thạo ngôn ngữ lập trình phổ biến nhất hiện nay.
          </p>
          <div className="flex items-center gap-6 text-sm text-gray-500">
            <div className="flex items-center gap-1">
              <BookOpenIcon className="w-4 h-4" />
              <span>25 bài học</span>
            </div>
            <div className="flex items-center gap-1">
              <ClockIcon className="w-4 h-4" />
              <span>8 giờ 30 phút</span>
            </div>
            <div className="flex items-center gap-1">
              <span>Giảng viên: Huỳnh Sỹ Khang</span>
            </div>
          </div>
        </div>
      </div>

      {/* Lesson Sidebar */}
      <div className="w-80 bg-gray-50 border-l border-gray-200">
        <div className="p-4 border-b border-gray-200">
          <h2 className="font-semibold text-gray-900 mb-2">Nội dung khóa học</h2>
          <div className="text-sm text-gray-600">
            6/25 bài học • 35% hoàn thành
          </div>
          <Progress value={35} className="mt-2" />
        </div>

        <div className="overflow-y-auto max-h-[calc(100vh-200px)]">
          {lessonData.map((lesson, index) => (
            <Card
              key={lesson.id}
              className={`m-2 cursor-pointer transition-all hover:shadow-md ${lesson.current
                  ? "border-blue-500 bg-blue-50"
                  : lesson.completed
                    ? "border-green-200 bg-green-50"
                    : "border-gray-200"
                }`}
            >
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 mt-1">
                    {lesson.completed ? (
                      <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                        <CheckIcon className="w-4 h-4 text-white" />
                      </div>
                    ) : lesson.current ? (
                      <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                        <PlayIcon className="w-3 h-3 text-white" />
                      </div>
                    ) : (
                      <div className="w-6 h-6 bg-gray-300 rounded-full flex items-center justify-center text-gray-600 text-xs font-medium">
                        {lesson.id}
                      </div>
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3
                      className={`font-medium text-sm mb-1 ${lesson.current
                          ? "text-blue-700"
                          : lesson.completed
                            ? "text-green-700"
                            : "text-gray-900"
                        }`}
                    >
                      {lesson.title}
                    </h3>
                    <div className="flex items-center gap-1 text-xs text-gray-500">
                      <ClockIcon className="w-3 h-3" />
                      <span>{lesson.duration}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};