import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./Pages/Home";
import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/500.css";
import "@fontsource/dm-sans/700.css";
import Footer from "./components/Footer";
import SignUp from "./dashboard/SignUp";
import SignIn from "./dashboard/SignIn";
import { ToastContainer } from "react-toastify";
import DashboardLayout from "./dashboard/DashboardLayout";
import Dashboard from "./dashboard/Dashboard";
import PageLayout from "./PageLayout";
import Settings from "./dashboard/Settings";
import CourseBuilder from "./dashboard/CourseBuilder";
import Courses from "./dashboard/Courses";
import ProtectedRoutes from "./routes/ProtectedRoutes";
import CourseDetails from "./dashboard/CourseDetails";
import NotFound from "./Pages/NotFound";
import ForgetPassword from "./dashboard/ForgetPassword";
import ResetPassword from "./dashboard/ResetPassword";

const App = () => {
  return (
    <div>
      <BrowserRouter>
        <ToastContainer
          position="top-right"
          autoClose={3000}
          pauseOnHover={true}
        />
        <Routes>
          <Route element={<PageLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/signin" element={<SignIn />} />
            <Route path="*" element={<NotFound/>}/>
            <Route path="/forgetpassword" element={<ForgetPassword/>}/>
            <Route path="/reset-password" element={<ResetPassword/>}/>
          </Route>


          {/* Dashboard Routes */}

          <Route
            element={
              <ProtectedRoutes>
                <DashboardLayout />
              </ProtectedRoutes>
            }
          >
            <Route path="/course/:id" element={
              <ProtectedRoutes>
                <CourseDetails/>
              </ProtectedRoutes>
            }/>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/coursebuilder" element={<CourseBuilder />} />
            <Route path="/course" element={<Courses />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default App;
