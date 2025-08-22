import { type JSX } from "react";
import { BrowserRouter as Router, Routes, Route, } from "react-router-dom";
import { PageMyCourse } from "./screens/PageMyCourse";
import { PageCourseDetail } from "./screens/PageCourseDetail";
import { PageHome } from "./screens/PageHome/PageHome";

export const App = (): JSX.Element => {
  return (
    <Router>
      <Routes>
        <Route path="/my-courses" element={<PageMyCourse />} />
        <Route path="/course-details" element={<PageCourseDetail />} />
        <Route path="/" element={<PageHome />} />
      </Routes>
    </Router>
  );
};