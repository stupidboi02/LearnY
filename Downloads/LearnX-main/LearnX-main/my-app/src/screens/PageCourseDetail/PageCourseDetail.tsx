import { type JSX } from "react";
import { HeaderSection } from "./sections/HeaderSection/HeaderSection";
import { MainContentSection } from "./sections/MainContentSection/MainContentSection";
import { FooterSection } from "../PageMyCourse/sections/FooterSection/FooterSection";

export const PageCourseDetail = (): JSX.Element => {
  return (
    <div className="flex flex-col items-start relative bg-blue-50 min-h-screen">
      <HeaderSection />
      <MainContentSection />
      <FooterSection />
    </div>
  );
};