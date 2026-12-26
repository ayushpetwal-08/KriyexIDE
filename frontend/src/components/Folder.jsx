import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronRight, FilePlus, FilePlus2, FolderClosed, FolderOpen, FolderPlus, Pencil, Trash, File as FileIcon, Trash2 } from 'lucide-react';
import { getFolderColor } from '../utils/customizeIcon';
import { createFile, createFolder } from '../features/file';
import { createPortal } from "react-dom";

const Folder = ({ projectId, tree, reloadTree, node, level = 0 }) => {
    const [folderName, setFolderName] = useState("");
    const [fileName, setFileName] = useState("");
    const [open, setOpen] = useState(false);
    const [creatingFolderIn, setCreatingFolderIn] = useState(null);
    const [creatingFileIn, setCreatingFileIn] = useState(null);
    const [menu, setMenu] = useState(null);

    const folderColor = getFolderColor(node?.name);

    const handleCreateFolder = async (e) => {
        if (e.key === 'Escape') {
            setCreatingFolderIn(null);
            setFolderName("");
            return;
        }
        if (e.key !== 'Enter' || !folderName.trim()) return;

        await createFolder({ projectId, name: folderName.trim(), parentId: node?._id });
        setFolderName("");
        setCreatingFolderIn(null);
        await reloadTree();
    };

    const handleCreateFile = async (e) => {
        if (e.key === 'Escape') {
            setCreatingFileIn(null);
            setFileName("");
            return;
        }
        if (e.key !== 'Enter' || !fileName.trim()) return;

        await createFile({ projectId, name: fileName.trim(), parentId: node?._id });
        setFileName("");
        setCreatingFileIn(null);
        await reloadTree();
    };

    const handleNewFolder = (folder) => {
        setCreatingFolderIn(folder._id);
        setCreatingFileIn(null);
        setOpen(true);
    };

    const handleNewFile = (folder) => {
        setCreatingFileIn(folder._id);
        setCreatingFolderIn(null);
        setOpen(true);
    };

    return (
        <div className="select-none text-sm">
            {/* Folder Row */}
            <motion.div
                onContextMenu={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setMenu({ x: e.clientX, y: e.clientY });
                }}
                style={{ paddingLeft: `${level * 12 + 8}px` }}
                className="group flex items-center justify-between pr-2 py-1 rounded-md cursor-pointer text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200/70 dark:hover:bg-zinc-800/70 transition-colors"
            >
                <div className="flex items-center gap-1.5 flex-1 min-w-0" onClick={() => setOpen(!open)}>
                    <motion.div
                        animate={{ rotate: open ? 90 : 0 }}
                        transition={{ duration: 0.15 }}
                        className="text-zinc-500 dark:text-zinc-400 shrink-0"
                    >
                        <ChevronRight size={14} />
                    </motion.div>
                    {open ? (
                        <FolderOpen size={16} className={`shrink-0 ${folderColor}`} />
                    ) : (
                        <FolderClosed size={16} className={`shrink-0 ${folderColor}`} />
                    )}
                    <span className="truncate font-medium">{node?.name}</span>
                </div>

                {/* Hover Quick Actions */}
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <motion.button
                        whileTap={{ scale: 0.9 }}
                        title="New File"
                        className="p-1 rounded hover:bg-zinc-300 dark:hover:bg-zinc-700 text-zinc-600 dark:text-zinc-400"
                        onClick={(e) => {
                            e.stopPropagation();
                            handleNewFile(node);
                        }}
                    >
                        <FilePlus size={13} />
                    </motion.button>
                    <motion.button
                        whileTap={{ scale: 0.9 }}
                        title="New Folder"
                        className="p-1 rounded hover:bg-zinc-300 dark:hover:bg-zinc-700 text-zinc-600 dark:text-zinc-400"
                        onClick={(e) => {
                            e.stopPropagation();
                            handleNewFolder(node);
                        }}
                    >
                        <FolderPlus size={13} />
                    </motion.button>
                </div>
            </motion.div>

            {/* Children & Inline Creation Inputs */}
            <AnimatePresence initial={false}>
                {open && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.15 }}
                        className="overflow-hidden"
                    >
                        {/* Inline New File Input */}
                        {creatingFileIn === node?._id && (
                            <div
                                style={{ paddingLeft: `${(level + 1) * 12 + 20}px` }}
                                className="flex items-center gap-1.5 pr-2 py-1"
                            >
                                <FileIcon size={14} className="text-zinc-400 shrink-0" />
                                <input
                                    autoFocus
                                    type="text"
                                    value={fileName}
                                    onChange={(e) => setFileName(e.target.value)}
                                    onKeyDown={handleCreateFile}
                                    onBlur={() => {
                                        setCreatingFileIn(null);
                                        setFileName("");
                                    }}
                                    placeholder="filename.js"
                                    className="w-full px-1.5 py-0.5 text-xs bg-white dark:bg-zinc-900 border border-sky-500 rounded outline-none text-zinc-800 dark:text-zinc-200"
                                />
                            </div>
                        )}

                        {/* Inline New Folder Input */}
                        {creatingFolderIn === node?._id && (
                            <div
                                style={{ paddingLeft: `${(level + 1) * 12 + 20}px` }}
                                className="flex items-center gap-1.5 pr-2 py-1"
                            >
                                <FolderClosed size={14} className="text-sky-400 shrink-0" />
                                <input
                                    autoFocus
                                    type="text"
                                    value={folderName}
                                    onChange={(e) => setFolderName(e.target.value)}
                                    onKeyDown={handleCreateFolder}
                                    onBlur={() => {
                                        setCreatingFolderIn(null);
                                        setFolderName("");
                                    }}
                                    placeholder="folder name"
                                    className="w-full px-1.5 py-0.5 text-xs bg-white dark:bg-zinc-900 border border-sky-500 rounded outline-none text-zinc-800 dark:text-zinc-200"
                                />
                            </div>
                        )}

                        {/* Render Nested Children */}
                        {node?.children?.map((child) =>
                            child.type === "folder" ? (
                                <Folder
                                    key={child._id}
                                    projectId={projectId}
                                    tree={tree}
                                    reloadTree={reloadTree}
                                    node={child}
                                    level={level + 1}
                                />
                            ) : (
                                <div
                                    key={child._id}
                                    style={{ paddingLeft: `${(level + 1) * 12 + 22}px` }}
                                    className="flex items-center gap-1.5 pr-2 py-1 rounded-md cursor-pointer text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200/70 dark:hover:bg-zinc-800/70"
                                >
                                    <FileIcon size={14} className="shrink-0" />
                                    <span className="truncate">{child.name}</span>
                                </div>
                            )
                        )}
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Right-Click Context Menu */}
            {menu &&
                createPortal(
                    <>
                        <div
                            className="fixed inset-0 z-40"
                            onClick={() => setMenu(null)}
                            onContextMenu={(e) => {
                                e.preventDefault();
                                setMenu(null);
                            }}
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.1 }}
                            style={{ left: menu.x, top: menu.y }}
                            className="fixed z-50 w-40 py-1 rounded-lg shadow-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 text-xs"
                        >
                            <button
                                className="w-full flex items-center gap-2 px-3 py-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-left"
                                onClick={() => {
                                    setMenu(null);
                                    handleNewFile(node);
                                }}
                            >
                                <FilePlus2 size={10} />
                                New File
                            </button>
                            <button
                                className="w-full flex items-center gap-2 px-3 py-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-left"
                                onClick={() => {
                                    setMenu(null);
                                    handleNewFolder(node);
                                }}
                            >
                                <FolderPlus size={10} />
                                New Folder
                            </button>
                            <button
                                className="w-full flex items-center gap-2 px-3 py-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-left"
                                onClick={() => setMenu(null)}
                            >
                                <Pencil size={10} />
                                Rename
                            </button>
                            <button
                                className="w-full flex items-center gap-2 px-3 py-1.5 hover:bg-red-500/10 text-red-500 text-left"
                                onClick={() => setMenu(null)}
                            >
                                <Trash2 size={10} />
                                Delete
                            </button>
                        </motion.div>
                    </>, document.body
                )}

{open && (
    <motion.div className=''>
        {node.children.map((child) => <Folder projectId={projectId} tree={tree} reloadTree={reloadTree} node={child} />)}
    </motion.div>
)}

        </div>
    )
};
export default Folder;