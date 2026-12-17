import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Browse from "./pages/Browse";
import Student from "./components/dashboard/Student";
import ReportLost from "./pages/ReportLost";
import ReportFound from "./pages/ReportFound";
import LoginForm from "./components/forms/LoginForm";
import SignInRequired from "./components/SignInRequired";
import ProtectedRoute from "./components/ProtectedRoute";


const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/browse" element={<Browse />} />
          <Route path="/student" element={<Student />} />

          <Route
            path="/sign-in-required/:type"
            element={<SignInRequired />}
          />

          <Route
            path="/login"
            element={<LoginForm />}
          />

          <Route
            path="/report/lost"
            element={
                <ProtectedRoute>
                    <ReportLost />
                </ProtectedRoute>
              }
          />

          <Route
              path="/report/found"
              element={
                  <ProtectedRoute>
                      <ReportFound />
                  </ProtectedRoute>
              }
          />
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default App;