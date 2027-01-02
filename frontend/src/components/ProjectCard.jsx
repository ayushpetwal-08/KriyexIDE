import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Star, Trash2 } from 'lucide-react';
import { deleteProject, toggleStar } from '../features/project';
import { useDispatch } from 'react-redux';
import { setCurrentProject, setdeleteProject, starProject } from '../redux/projectSlice';
import { useNavigate } from 'react-router-dom';

const ProjectCard = ({ project }) => {
  const [loadingStar, setLoadingStar] = useState(false);
  const [loadingDelete, setLoadingDelete] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleToggleStar = async (e) => {
    e.stopPropagation(); 
    if (loadingStar) return;
    setLoadingStar(true);
    try {
      await toggleStar(project?._id);
      dispatch(starProject(project?._id));
    } finally {
      setLoadingStar(false);
    }
  };

  const handleDelete = async (e) => {
    e.stopPropagation();
    if (loadingDelete) return;
    setLoadingDelete(true);
    try {
      await deleteProject(project?._id);
      dispatch(setdeleteProject(project?._id));
    } catch (error) {
      console.error("Delete failed:", error);
    } finally {
      setLoadingDelete(false);
    }
  };


  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      whileHover={{ y: -3 }}
      transition={{ duration: 0.18, ease: "easeOut" }}
      onClick={() => {
        navigate(`/project/${project?._id}`)
      }}
      className="group relative flex h-full cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white/95 p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_6px_18px_-12px_rgba(15,23,42,0.12)] ring-1 ring-inset ring-white/80 backdrop-blur-sm transition-all duration-200 hover:border-indigo-500/25 hover:shadow-[0_14px_30px_-14px_rgba(15,23,42,0.18)] dark:border-white/[0.08] dark:bg-[#0f1015]/90 dark:shadow-[0_12px_30px_-18px_rgba(0,0,0,0.8)] dark:ring-white/[0.03] dark:hover:border-white/[0.18] dark:hover:bg-[#14161d]"
    >
      {/* Subtle Top Accent Line on Hover */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-indigo-500/0 via-indigo-500/60 to-sky-500/0 opacity-0 transition-opacity duration-200 group-hover:opacity-100" />

      {/* Header & Description */}
      <div>
        <div className="mb-2 flex items-start justify-between gap-2">
          <h3 className="truncate pr-1 text-[14.5px] font-semibold tracking-tight text-slate-900 transition-colors group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-300">
            {project.name}
          </h3>

          {/* Star Button */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.88 }}
            disabled={loadingStar}
            onClick={handleToggleStar}
            className={`shrink-0 rounded-lg p-1.5 transition-all duration-150 ${
              project.starred
                ? "bg-amber-400/12 text-amber-400 opacity-100"
                : "text-slate-400 opacity-0 hover:bg-amber-400/10 hover:text-amber-400 group-hover:opacity-100 dark:text-zinc-500"
            } ${loadingStar ? "cursor-wait opacity-60" : "cursor-pointer"}`}
          >
            <Star
              size={14}
              className={project.starred ? "fill-amber-400" : ""}
            />
          </motion.button>
        </div>

        <p className="line-clamp-2 min-h-[38px] text-[12.5px] leading-relaxed text-slate-500 dark:text-slate-400">
          {project.description || "No Description"}
        </p>
      </div>

      {/* Footer / Delete Section */}
      <div className="mt-5 flex h-7 items-center justify-end border-t border-slate-200/75 pt-3 dark:border-white/[0.07]">
        {confirmDelete ? (
          <motion.div
            initial={{ opacity: 0, x: 6 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 6 }}
            transition={{ duration: 0.15 }}
            className="flex items-center gap-1.5"
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setConfirmDelete(false);
              }}
              className="cursor-pointer rounded-md border border-slate-200/80 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300 dark:hover:bg-white/[0.09] dark:hover:text-white"
            >
              Cancel
            </button>

            <button
              disabled={loadingDelete}
              type="button"
              onClick={handleDelete}
              className="cursor-pointer rounded-md bg-red-500/12 px-2.5 py-1 text-[11px] font-semibold text-red-600 transition-colors hover:bg-red-600 hover:text-white disabled:cursor-wait disabled:opacity-60 dark:bg-red-500/15 dark:text-red-400 dark:hover:bg-red-500 dark:hover:text-white"
            >
              Yes
            </button>
          </motion.div>
        ) : (
          <motion.button
            type="button"
            initial={{ opacity: 0.8 }}
            animate={{ opacity: 1 }}
            whileTap={{ scale: 0.9 }}
            onClick={(e) => {
              e.stopPropagation();
              setConfirmDelete(true);
            }}
            className="cursor-pointer rounded-lg p-1.5 text-slate-400 opacity-0 transition-all duration-150 hover:bg-red-500/10 hover:text-red-600 group-hover:opacity-100 dark:text-zinc-500 dark:hover:bg-red-500/15 dark:hover:text-red-400"
          >
            <Trash2 size={13.5} />
          </motion.button>
        )}
      </div>
    </motion.div>
  );
};

export default ProjectCard;
