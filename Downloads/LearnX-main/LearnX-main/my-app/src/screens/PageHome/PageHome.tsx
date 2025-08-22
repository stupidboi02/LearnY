import { type JSX } from "react";
import { FeaturedCoursesSection } from "./sections/FeaturedCoursesSection/FeaturedCoursesSection";
import { HeroSection } from "./sections/HeroSection/HeroSection";
// import { KeyFeaturesSection } from "./sections/KeyFeaturesSection/KeyFeaturesSection";
import { LatestNewsSection } from "./sections/LatestNewsSection";
import { MainNavbarSection } from "./sections/MainNavbarSection/MainNavbarSection";
import { SiteFooterSection } from "./sections/SiteFooterSection/SiteFooterSection";
import { SuccessStoriesSection } from "./sections/SuccessStoriesSection/SuccessStoriesSection";
import { UserReviewsSection } from "./sections/UserReviewsSection/UserReviewsSection";

export const PageHome = (): JSX.Element => {
    return (
        <main className="flex flex-col w-full bg-[#ffffff] overflow-hidden">
            <MainNavbarSection />
            <HeroSection />
            <SuccessStoriesSection />
            {/* <KeyFeaturesSection /> */}
            <FeaturedCoursesSection />
            <UserReviewsSection />
            <LatestNewsSection />
            <SiteFooterSection />
        </main>
    );
};
