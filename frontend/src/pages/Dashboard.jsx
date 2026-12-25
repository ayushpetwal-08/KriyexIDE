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
            <div className='relative flex h-screen w-full items-center justify-center overflow-hidden bg-gray-100 px-4 transition-colors duration-300 dark:bg-[#080809]'>

                {/* 1. Background Dot/Grid Pattern (khaali-pan bharne ke liye) */}
                <div className='pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:32px_32px]' />

                {/* 2. Ambient Glows */}
                <div className='pointer-events-none absolute -top-32 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-indigo-500/10 blur-[120px] dark:bg-white/5' />
                <div className='pointer-events-none absolute -bottom-32 right-1/4 h-[350px] w-[350px] rounded-full bg-blue-500/10 blur-[120px] dark:bg-indigo-500/10' />

                {/* 3. Subtle Corner Branding / Status (Top) */}
                <div className='absolute top-6 left-6 hidden items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-500 sm:flex'>
                    <span className='h-2 w-2 rounded-full bg-emerald-500 animate-pulse' />
                    <span>KriyexIDE Ai</span>
                </div>
                <div className='absolute top-6 right-6 hidden text-xs text-slate-400 dark:text-slate-600 sm:block'>
                    v1.0.0
                </div>

                {/* Main Login Card */}
                <div className='relative w-full max-w-sm rounded-2xl border border-slate-200/80 bg-white/80 p-8 text-center shadow-xl shadow-slate-200/50 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.03] dark:shadow-black/50'>

                    {/* Logo */}
                    <div className='mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-xl border border-slate-200 bg-white shadow-lg shadow-black/5 dark:border-white/10 dark:bg-[#121215]'>
                        <span className='text-lg font-bold tracking-tight text-slate-900 dark:text-white'>K.IDE</span>
                    </div>

                    {/* Heading & Subtext */}
                    <h2 className='mb-2 text-xl font-bold text-slate-900 dark:text-white'>
                        Welcome to KriyexIDE
                    </h2>
                    <p className='mb-5 text-[13.5px] leading-relaxed text-slate-500 dark:text-slate-400'>
                        Sign in to access your projects and continue building.
                    </p>

                    {/* Mini Feature Pills (Sirf visual balance ke liye) */}
                    <div className='mb-6 flex flex-wrap items-center justify-center gap-2'>
                        <span className='rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-medium text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-400'>
                            Cloud Sync
                        </span>
                        <span className='rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-medium text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-400'>
                            Fast Preview
                        </span>
                        <span className='rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-medium text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-400'>
                            Multi-file
                        </span>
                    </div>

                    {/* Google Button */}
                    <button
                        onClick={handleLogin}
                        disabled={loading}
                        className='flex w-full cursor-pointer items-center justify-center gap-3 rounded-lg border border-slate-200 bg-white py-2.5 text-[13.5px] font-medium text-slate-800 shadow-sm transition-all duration-150 hover:bg-slate-50 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70 dark:border-transparent dark:bg-white dark:hover:bg-slate-100'
                    >
                        <FcGoogle className='text-lg' />
                        {loading ? "Signing in..." : "Continue with Google"}
                    </button>

                    {/* Subtle Divider + Terms */}
                    <div className='mt-6 border-t border-slate-200/70 pt-4 dark:border-white/5'>
                        <p className='text-[11px] text-slate-400 dark:text-slate-500'>
                            By continuing you agree to our Terms & Privacy Policy.
                        </p>
                    </div>
                </div>

                {/* 4. Subtle Footer Text (Bottom) */}
                <div className='absolute bottom-5 text-center text-[11px] text-slate-400 dark:text-slate-600'>
                    © {new Date().getFullYear()} KriyexIDE. Built for developers.
                </div>
            </div>
        );
    }


    return (
        <div className="relative flex h-screen w-full flex-col overflow-hidden bg-slate-50 transition-colors duration-300 dark:bg-[#08080a]">
            <div className="pointer-events-none absolute -top-40 left-1/3 hidden h-175 w-175 blur-[140px] dark:block rounded-full bg-white/7" />
            <div className="pointer-events-none absolute top-1/3 right-0 hidden h-125 w-125 blur-[130px] dark:block rounded-full bg-white/4" />

            <div className="relative flex min-h-0 flex-1 flex-col">
                <Navbar />
                <div className="flex min-h-0 flex-1">
                    <Sidebar activeSession={activeSession} setActiveSession={setActiveSession} />
                    <div className='min-h-0 flex-1 overflow-y-auto px-8 py-8 scrollbar-thin[scrollbar-color:rgba(100,116,139,0.35)_transparent] [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-slate-300 [&::-webkit-scrollbar-thumb]:border-2 [&::-webkit-scrollbar-thumb]:border-solid [&::-webkit-scrollbar-thumb]:border-transparent [&::-webkit-scrollbar-thumb]:bg-clip-padding hover:[&::-webkit-scrollbar-thumb]:bg-slate-400 dark:[&::-webkit-scrollbar-thumb]:bg-white/10 dark:hover:[&::-webkit-scrollbar-thumb]:bg-white/20'>
                        <div className="mb-8 flex items-start justify-between">
                            <div>
                                <h1 className="flex items-center gap-2 text-[26px] font-sans font-bold text-slate-900 dark:text-white">Welcome Back, {" "}{(userData?.name).split(" ")[0] || "User"}👋</h1>
                                <p className=" text-[13.5px] text-slate-500 dark:text-slate-400">Ready to build something new?</p>
                            </div>

                            <button className='flex shrink-0 items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2.5 text-[13.5px] font-semibold text-white shadow-sm transition-opacity duration-150 hover:opacity-90 dark:bg-white dark:text-slate-900' onClick={() => setOpenModel(true)} >
                                <Plus size={16} />
                                New Project
                            </button>
                        </div>
                        <div className="mb-4 flex items-center justify-between">
                            <h2 className="text-[16px] font-semibold text-slate-900 dark:text-white">
                                {activeSession == "starred" ? "Starred Projects" : "Recent Projects"}
                            </h2>
                        </div>

                        {loadingProjects ? (
                            <div className="flex min-h-75items-center justify-center">
                                <Loader2 size={28} className="animate-spin text-slate-400 dark:text-slate-500" />
                            </div>
                        ) : projects.length == 0 ? (
                            <div className="mb-8 flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 
                            text-center bg-white/40 py-16 dark:border-white/1 dark:bg-white/1">
                                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-slate-900/5 dark;bg-white/10">
                                    <Folder size={24} className="text-slate-500 dark:text-white"
                                    />
                                </div>
                                <h3 className="mb-1.5 text-[16px] font-semibold text-slate-900 dark:text-white">
                                    {activeSession == "starred" ? "No starred projects" : "No projects yet"}
                                </h3>
                                <p className="mb-5 max-w-xs text-[13px] text-slate-500 dark:text-slate-500">
                                    {activeSession == "starred" ? "Star a project to see it here." : "Create your first project and start building something amazing!"}
                                </p>
                            </div>
                        ) : (
                            <div className=" grid mb-8 grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                                {projects.map((p, idx) => (
                                    <ProjectCard project={p} key={idx} />
                                ))}
                            </div>
                        )}
                    </div>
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