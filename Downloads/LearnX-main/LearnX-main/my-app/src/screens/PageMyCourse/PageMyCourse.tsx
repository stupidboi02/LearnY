import type { JSX } from "react";
import { FooterSection } from "./sections/FooterSection/FooterSection";
import { HeaderSection } from "./sections/HeaderSection/HeaderSection";

export const PageMyCourse = (): JSX.Element => {
  return (
    <div className="flex flex-col items-start relative bg-blue-50">
      <HeaderSection />
      <FooterSection />
    </div>
  );
};
