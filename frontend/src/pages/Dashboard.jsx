import { FcGoogle } from "react-icons/fc";
import { signInWithPopup } from 'firebase/auth';
import { auth, googleProvider } from '../firebase';
import { login } from '../features/login';
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setUserData } from "../redux/userSlice";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { Folder, Loader2, Plus } from "lucide-react";
import { getProjects, getStarredProjects } from "../features/project";
import { setProjects } from "../redux/projectSlice";
import ProjectCard from "../components/ProjectCard";
import CreateProjectModel from "../components/CreateProjectModel";

const Dashboard = () => {

    const [loading, setLoading] = useState(false);
    const [activeSession, setActiveSession] = useState("projects");
    const [loadingProjects, setLoadingProjects] = useState(false);
    const [openModel, setOpenModel] = useState(false);
    const dispatch = useDispatch();
    const { userData } = useSelector(state => state.user);
    const { projects, starredProjects } = useSelector(state => state.project);
    const handleLogin = async () => {
        setLoading(true);
        const result = await signInWithPopup(auth, googleProvider);
        const token = await result.user.getIdToken();

        const data = await login(token);
        dispatch(setUserData(data))
        setLoading(false);
    }

    const fetchAllProject = async () => {
        setLoadingProjects(true);
        const data = await getProjects();
        dispatch(setProjects(data));
        setLoadingProjects(false);
    }
    const fetchStarredProject = async () => {
        setLoadingProjects(true);
        const data = await getStarredProjects();
        dispatch(setProjects(data));
        setLoadingProjects(false);
    }

    useEffect(() => {
        if (activeSession == "projects") {
            fetchAllProject();
        } else {
            fetchStarredProject();
        }
    }, [activeSession]);

    if (!userData) {
        return (
            <div className="relative flex h-screen w-full items-center justify-center overflow-hidden bg-[#f8fafc] px-4 text-slate-900 antialiased selection:bg-indigo-500/20 dark:bg-[#060608] dark:text-slate-100">

                {/* Subtle Architectural Grid */}
                <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(15,23,42,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.04)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_50%,#000_60%,transparent_100%)] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)]" />

                {/* Ambient Lighting */}
                <div className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[680px] -translate-x-1/2 rounded-full bg-indigo-500/12 blur-[130px] dark:bg-indigo-500/15" />
                <div className="pointer-events-none absolute bottom-[-140px] right-[15%] h-[300px] w-[360px] rounded-full bg-sky-500/10 blur-[120px] dark:bg-cyan-500/10" />

                {/* Top Corner Status */}
                <div className="absolute top-6 left-7 hidden items-center gap-2.5 rounded-full border border-slate-200/80 bg-white/75 px-3 py-1.5 text-xs font-medium text-slate-600 shadow-xs backdrop-blur-md dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-400 sm:flex">
                    <span className="relative flex h-2 w-2">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                    </span>
                    <span className="tracking-tight">KriyexIDE AI</span>
                </div>
                <div className="absolute top-6 right-7 hidden rounded-md border border-slate-200/70 bg-white/60 px-2.5 py-1 font-mono text-[11px] text-slate-500 backdrop-blur-sm dark:border-white/10 dark:bg-white/[0.02] dark:text-slate-500 sm:block">
                    v1.0.0
                </div>

                {/* Main Login Card */}
                <div className="relative w-full max-w-[400px] rounded-2xl border border-slate-200/90 bg-white/90 p-8 text-center shadow-[0_24px_60px_-15px_rgba(15,23,42,0.12)] ring-1 ring-inset ring-white/80 backdrop-blur-2xl dark:border-white/[0.09] dark:bg-[#0d0e12]/85 dark:shadow-[0_24px_70px_-15px_rgba(0,0,0,0.75)] dark:ring-white/[0.04]">

                    {/* Brand Mark */}
                    <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-slate-200/90 bg-gradient-to-b from-white to-slate-50 shadow-[0_8px_20px_-6px_rgba(15,23,42,0.12)] dark:border-white/15 dark:from-[#181a20] dark:to-[#101116] dark:shadow-[0_10px_25px_-6px_rgba(0,0,0,0.6)]">
                        <span className="bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-600 bg-clip-text text-[15px] font-extrabold tracking-tight text-transparent dark:from-white dark:via-slate-100 dark:to-indigo-300">
                            K.IDE
                        </span>
                    </div>

                    {/* Heading & Subtext */}
                    <h2 className="mb-2 text-[22px] font-semibold tracking-tight text-slate-900 dark:text-white">
                        Welcome to KriyexIDE
                    </h2>
                    <p className="mb-6 text-[13.5px] leading-relaxed text-slate-500 dark:text-slate-400">
                        Sign in to access your projects and continue building.
                    </p>

                    {/* Feature Pills */}
                    <div className="mb-7 flex flex-wrap items-center justify-center gap-1.5">
                        <span className="rounded-full border border-slate-200/90 bg-slate-50/90 px-3 py-1 text-[11px] font-medium tracking-wide text-slate-600 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-slate-300">
                            Cloud Sync
                        </span>
                        <span className="rounded-full border border-slate-200/90 bg-slate-50/90 px-3 py-1 text-[11px] font-medium tracking-wide text-slate-600 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-slate-300">
                            Fast Preview
                        </span>
                        <span className="rounded-full border border-slate-200/90 bg-slate-50/90 px-3 py-1 text-[11px] font-medium tracking-wide text-slate-600 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-slate-300">
                            Multi-file
                        </span>
                    </div>

                    {/* Google Sign-In Button */}
                    <button
                        onClick={handleLogin}
                        disabled={loading}
                        className="group relative flex w-full cursor-pointer items-center justify-center gap-3 rounded-xl border border-slate-200/90 bg-white px-4 py-3 text-[13.5px] font-semibold text-slate-800 shadow-[0_1px_2px_rgba(15,23,42,0.06),0_6px_16px_-6px_rgba(15,23,42,0.08)] transition-all duration-200 hover:-translate-y-[1px] hover:border-slate-300 hover:bg-slate-50 hover:shadow-[0_10px_22px_-8px_rgba(15,23,42,0.14)] active:translate-y-0 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-65 dark:border-white/15 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100"
                    >
                        <FcGoogle className="text-[19px] transition-transform duration-200 group-hover:scale-105" />
                        <span>{loading ? "Signing in..." : "Continue with Google"}</span>
                    </button>

                    {/* Divider & Legal */}
                    <div className="mt-7 border-t border-slate-200/80 pt-4 dark:border-white/[0.07]">
                        <p className="text-[11.5px] leading-normal text-slate-400 dark:text-slate-500">
                            By continuing you agree to our Terms &amp; Privacy Policy.
                        </p>
                    </div>
                </div>

                {/* Bottom Footer */}
                <div className="absolute bottom-5 text-center text-[11.5px] tracking-wide text-slate-400 dark:text-slate-600">
                    © {new Date().getFullYear()} KriyexIDE. Built for developers.
                </div>
            </div>
        );
    }


    return (
        <div className="relative flex h-screen w-full flex-col overflow-hidden bg-[#f8fafc] text-slate-900 antialiased selection:bg-indigo-500/20 dark:bg-[#060608] dark:text-slate-100">
            {/* Ambient Workspace Glows */}
            <div className="pointer-events-none fixed -top-44 left-1/3 hidden h-[520px] w-[680px] rounded-full bg-indigo-500/[0.06] blur-[150px] dark:block" />
            <div className="pointer-events-none fixed top-1/3 right-0 hidden h-[420px] w-[460px] rounded-full bg-sky-500/[0.05] blur-[140px] dark:block" />

            <div className="relative flex min-h-0 flex-1 flex-col">
                <Navbar />
                <div className="flex min-h-0 flex-1">
                    <Sidebar activeSession={activeSession} setActiveSession={setActiveSession} />
                    <main className="min-h-0 flex-1 overflow-y-auto px-6 py-7 sm:px-9 sm:py-8 [scrollbar-color:rgba(100,116,139,0.3)_transparent] [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:border-2 [&::-webkit-scrollbar-thumb]:border-solid [&::-webkit-scrollbar-thumb]:border-transparent [&::-webkit-scrollbar-thumb]:bg-slate-300/90 [&::-webkit-scrollbar-thumb]:bg-clip-padding hover:[&::-webkit-scrollbar-thumb]:bg-slate-400 dark:[&::-webkit-scrollbar-thumb]:bg-white/10 dark:hover:[&::-webkit-scrollbar-thumb]:bg-white/20">
                        <div className="mx-auto w-full max-w-[1440px]">

                            {/* Page Header */}
                            <div className="mb-8 flex flex-col gap-4 border-b border-slate-200/80 pb-6 dark:border-white/[0.07] sm:flex-row sm:items-center sm:justify-between">
                                <div className="space-y-1">
                                    <h1 className="flex items-center gap-2.5 text-[26px] font-semibold tracking-tight text-slate-900 dark:text-white sm:text-[28px]">
                                        <span>Welcome Back, {(userData?.name).split(" ")[0] || "User"}</span>
                                        <span className="text-[24px]" aria-hidden="true">👋</span>
                                    </h1>
                                    <p className="text-[14px] text-slate-500 dark:text-slate-400">
                                        Ready to build something new?
                                    </p>
                                </div>

                                <button
                                    className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-[13.5px] font-semibold text-white shadow-[0_1px_2px_rgba(15,23,42,0.12),0_8px_18px_-6px_rgba(15,23,42,0.28)] transition-all duration-150 hover:-translate-y-[1px] hover:bg-slate-800 active:translate-y-0 active:scale-[0.99] dark:bg-white dark:text-slate-950 dark:shadow-[0_8px_22px_-6px_rgba(255,255,255,0.2)] dark:hover:bg-slate-100"
                                    onClick={() => setOpenModel(true)}
                                >
                                    <Plus size={16} strokeWidth={2.4} />
                                    <span>New Project</span>
                                </button>
                            </div>

                            {/* Section Header */}
                            <div className="mb-5 flex items-center justify-between">
                                <div className="flex items-center gap-2.5">
                                    <h2 className="text-[15px] font-semibold tracking-tight text-slate-900 dark:text-white">
                                        {activeSession == "starred" ? "Starred Projects" : "Recent Projects"}
                                    </h2>
                                    <span className="rounded-full border border-slate-200/80 bg-white px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-500 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-400">
                                        {projects.length}
                                    </span>
                                </div>
                            </div>

                            {/* Content States */}
                            {loadingProjects ? (
                                <div className="flex min-h-[300px] flex-col items-center justify-center gap-3 rounded-2xl border border-slate-200/70 bg-white/60 dark:border-white/[0.06] dark:bg-white/[0.015]">
                                    <Loader2 size={28} className="animate-spin text-indigo-500 dark:text-indigo-400" />
                                    <span className="text-xs font-medium text-slate-400 dark:text-slate-500">
                                        Loading workspace...
                                    </span>
                                </div>
                            ) : projects.length == 0 ? (
                                <div className="mb-8 flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300/90 bg-white/70 px-6 py-16 text-center backdrop-blur-sm dark:border-white/[0.12] dark:bg-white/[0.02]">
                                    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-slate-200/80 bg-slate-100/80 shadow-inner dark:border-white/10 dark:bg-white/[0.05]">
                                        <Folder size={24} className="text-slate-500 dark:text-slate-300" />
                                    </div>
                                    <h3 className="mb-1.5 text-[16px] font-semibold tracking-tight text-slate-900 dark:text-white">
                                        {activeSession == "starred" ? "No starred projects" : "No projects yet"}
                                    </h3>
                                    <p className="max-w-sm text-[13.5px] leading-relaxed text-slate-500 dark:text-slate-400">
                                        {activeSession == "starred" ? "Star a project to see it here." : "Create your first project and start building something amazing!"}
                                    </p>
                                </div>
                            ) : (
                                <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                                    {projects.map((p, idx) => (
                                        <ProjectCard project={p} key={idx} />
                                    ))}
                                </div>
                            )}
                        </div>
                    </main>
                </div>
            </div>
            {openModel && <CreateProjectModel
                open={openModel}
                onClose={() => setOpenModel(false)}
            /> }
            
        </div>
    )
}

export default Dashboard;
