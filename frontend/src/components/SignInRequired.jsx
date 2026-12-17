import { useNavigate, useParams } from "react-router-dom";

import Header from "../components/Header";
import Footer from "../components/Footer";

const SignInRequired = () => {

    const navigate = useNavigate();
    const { type } = useParams();

    const destination = type === "found"
        ? "/report/found"
        : "/report/lost";

    return (
        <>
            <Header />

            <main className="flex flex-col bg-paper border-b-[1.5px] border-ink">
                <section className="mx-auto w-full max-w-[1440px] px-6 md:px-8 py-10 md:py-12">

                    <div>
                        <p className="mb-3 text-sm text-forest uppercase tracking-[4px] font-bold font-mono">
                            Campus Access
                        </p>

                        <h1 className="mb-3 text-4xl font-extrabold tracking-tight md:text-5xl">
                            Sign In to Continue.
                        </h1>

                        <p className="mt-3 text-md text-muted">
                            Sign in with your campus email to submit and track reports or claims.
                        </p>

                        <button
                            className="border-[1.5px] border-ink bg-forest px-4 py-2.5 text-white font-sans font-bold cursor-pointer text-sm mt-7 md:text-base hover:shadow-tag transition hover:-translate-y-0.5"
                            onClick={() => navigate("/login", {
                                state: { from: destination }
                            })}
                        >
                            Sign In
                        </button>
                    </div>

                </section>
            </main>

            <Footer />
        </>
    );
};

export default SignInRequired;
