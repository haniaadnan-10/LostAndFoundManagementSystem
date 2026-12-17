
import React from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import LostItemForm from "../components/forms/LostItemForm";

const ReportLost = () => {
    const navigate = useNavigate();

    return (
        <>
            <Header />
            <LostItemForm />
            <Footer />
        </>
    );
};

export default ReportLost;
