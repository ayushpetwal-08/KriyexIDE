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
      onClick={() =>{ 
        navigate(`/project/${project?._id}`)
      }}
      className='group relative cursor-pointer rounded-2xl border border-black/6 bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-all duration-200 hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)] dark:border-white/7 dark:bg-white/3 dark:shadow-none dark:hover:border-white/[0.14] dark:hover:bg-white/4.5' 
    >
      {/* Star Icon */}
      <motion.button
        type="button"
        whileTap={{ scale: 0.9 }}
        disabled={loadingStar}
        onClick={handleToggleStar}
        className={`absolute right-4 top-4 rounded-md p-1 transition-opacity hover:text-amber-400 ${
          project.starred
            ? "opacity-100 text-amber-400"
            : "opacity-0 text-zinc-300 group-hover:opacity-100 dark:text-zinc-600"
        } ${loadingStar ? "cursor-wait opacity-60" : ""}`}
      >
        <Star
          size={15}
          className={project.starred ? "fill-amber-400" : ""}
        />
      </motion.button>

      {/* Title & Description */}
      <h3 className='mb-1.5 truncate pr-6 text-[14px] font-semibold tracking-tight text-zinc-900 dark:text-white'>
        {project.name}
      </h3>
      <p className='line-clamp-2 min-h-10 text-[12.5px] leading-snug text-zinc-500'>
        {project.description || "No Description"}
      </p>

      {/* Footer / Delete Section */}
      <div className='mt-4 flex h-7 items-center justify-end border-t border-black/5 pt-3 dark:border-white/6'>
        {confirmDelete ? (
          <motion.div
            initial={{ opacity: 0, x: 6 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 6 }}
            transition={{ duration: 0.15 }}
            className='flex items-center gap-1.5'
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setConfirmDelete(false);
              }}
              className='rounded-md px-2 py-1 text-[11px] font-medium text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-800 dark:text-zinc-400 dark:hover:bg-white/8 dark:hover:text-zinc-200'
            >
              Cancel
            </button>

            <button
              disabled={loadingDelete}
              type="button"
              onClick={handleDelete}
              className='rounded-md bg-red-500/10 px-2 py-1 text-[11px] font-medium text-red-600 transition-colors hover:bg-red-500 hover:text-white dark:bg-red-500/15 dark:text-red-400 dark:hover:bg-red-500 dark:hover:text-white'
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
            className='rounded-md p-1.5 text-zinc-400 opacity-0 transition-all hover:bg-red-500/10 hover:text-red-500 group-hover:opacity-100 dark:text-zinc-500 dark:hover:bg-red-500/15 dark:hover:text-red-400'
          >
            <Trash2 size={13} />
          </motion.button>
        )}
      </div>
    </motion.div>
  );
};

export default ProjectCard;
