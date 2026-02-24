import { createBrowserRouter } from "react-router";
import { HomePage } from "./pages/HomePage";
import { StudentLoginPage } from "./pages/StudentLoginPage";
import { AssessmentPage } from "./pages/AssessmentPage";
import { AdminLoginPage } from "./pages/AdminLoginPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: HomePage,
  },
  {
    path: "/student-login",
    Component: StudentLoginPage,
  },
  {
    path: "/assessment",
    Component: AssessmentPage,
  },
  {
    path: "/admin-login",
    Component: AdminLoginPage,
  },
]);
