import { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronRight, FilePlus, FilePlus2, FolderClosed, FolderOpen, FolderPlus, Pencil, Trash2 } from 'lucide-react';
import { getFileIcon, getFolderColor } from '../utils/customizeIcon';
import { createFile, createFolder, deleteFile, updateFile } from '../features/file';
import { createPortal } from "react-dom";

const Folder = ({ projectId, tree, openFile, reloadTree, node, level = 0 }) => {
    const [folderName, setFolderName] = useState("");
    const [fileName, setFileName] = useState("");
    const [open, setOpen] = useState(false);
    const [creatingFolderIn, setCreatingFolderIn] = useState(null);
    const [creatingFileIn, setCreatingFileIn] = useState(null);
    const [menu, setMenu] = useState(null);
    const [renaming, setRenaming] = useState(false);
    const [renameValue, setRenameValue] = useState("");

    const folderColor = getFolderColor(node?.name);

    const handleCreateFolder = async () => {
        await createFolder({ projectId, name: folderName.trim(), parentId: node?._id });
        await reloadTree();
    };
    const handleCreateFile = async () => {
        const lang = fileName.split(".").pop();
        await createFile({ projectId, name: fileName.trim(), parentId: node?._id, language: lang });
        await reloadTree();
    }

    const handleRenameFile = async () => {
        await updateFile({ name: renameValue, content: node?.content, id: node?._id });
        await reloadTree();
    }

    const handleDeleteFile = async () => {
        await deleteFile(node?._id);
        await reloadTree();
    }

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

    // File oprations:-
    if (node.type == "file") {
        const { icon: Icon, color } = getFileIcon(node.name);
        return (
            <div
                className="relative select-none text-sm">
                <motion.div
                    onClick={() => openFile(node)}
                    onContextMenu={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setMenu({ x: e.clientX, y: e.clientY });
                    }}
                    style={{ paddingLeft: `${level * 12 + 8}px` }}
                    className="group flex items-center justify-between pr-2 py-1 rounded-md cursor-pointer text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200/70 dark:hover:bg-zinc-800/70 transition-colors"
                >
                    <div className="flex items-center gap-1.5 flex-1 min-w-0">

                        <Icon className={`${color}`} />
                        <span className="truncate font-medium">{node?.name}</span>
                    </div>
                </motion.div>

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
                                        setMenu(null)
                                        setRenaming(true)
                                    }}
                                >
                                    <Pencil size={10} />
                                    Rename
                                </button>
                                <button
                                    className="w-full flex items-center gap-2 px-3 py-1.5 hover:bg-red-500/10 text-red-500 text-left"
                                    onClick={() => {
                                        setMenu(null)
                                        handleDeleteFile();
                                    }}
                                >
                                    <Trash2 size={10} />
                                    Delete
                                </button>
                            </motion.div>
                        </>, document.body
                    )}
                {
                    renaming && (
                        <div className='py-1 pl-1'>
                            <motion.input
                                initial={{ opacity: 0, y: -4 }}
                                animate={{ opacity: 1, y: 0 }}
                                autoFocus
                                value={renameValue}
                                placeholder={node?.name}
                                className="w-full rounded-md border border-white/1 bg-white/1 px-2.5 py-1.5 text-[13px] text-white placeholder-zinc-500 outline-none transition-all focus:border-sky-400/50 focus:ring-2 focus:ring-sky-400/15"
                                onChange={(e) => setRenameValue(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter") {
                                        handleRenameFile();
                                        setRenameValue("");
                                        setRenaming(false);
                                    }
                                    if (e.key === "Escape") {
                                        setRenameValue("");
                                        setRenaming(false);
                                    }
                                }}
                            />
                        </div>
                    )
                }
            </div>
        )
    }

    // Folder part (operatons) :-

    return (
        <div className="relative select-none text-sm">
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
                                onClick={() => {
                                    setMenu(null)
                                    setRenaming(true);
                                }}
                            >
                                <Pencil size={10} />
                                Rename
                            </button>
                            {node.parentId != null && (
                                <button
                                    className="w-full flex items-center gap-2 px-3 py-1.5 hover:bg-red-500/10 text-red-500 text-left"
                                    onClick={() => {
                                        setMenu(null)
                                        handleDeleteFile();
                                    }}
                                >
                                    <Trash2 size={10} />
                                    Delete
                                </button>
                            )}

                        </motion.div>
                    </>, document.body
                )}

            {open && (
                <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.16, ease: "easeOut" }}
                    className='ml-5 overflow-hidden border border-white/5 pl-1'>
                    {node.children.map((child) => (
                        <Folder
                            key={child._id}
                            projectId={projectId}
                            tree={tree}
                            openFile={openFile}
                            reloadTree={reloadTree}
                            node={child}
                        />
                    ))}
                </motion.div>
            )}


            {/* Create folder */}
            {
                (creatingFolderIn === node._id) && (
                    <div className='py-1 pl-1'>
                        <motion.input
                            initial={{ opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            autoFocus
                            value={folderName}
                            placeholder="Folder Name"
                            className="w-full rounded-md border border-white/1 bg-white/1 px-2.5 py-1.5 text-[13px] dark:text-white placeholder-zinc-500 outline-none transition-all focus:border-sky-400/50 focus:ring-2 focus:ring-sky-400/15 text-black"
                            onChange={(e) => setFolderName(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                    handleCreateFolder(e);
                                    setFolderName("");
                                    setCreatingFolderIn(null);
                                }
                                if (e.key === "Escape") {
                                    setFolderName("");
                                    setCreatingFolderIn(null);
                                }
                            }}
                        />
                    </div>
                )
            }

            {/* Create file */}
            {
                (creatingFileIn === node._id) && (
                    <div className='py-1 pl-1'>
                        <motion.input
                            initial={{ opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            autoFocus
                            value={fileName}
                            placeholder="File Name"
                            className="w-full rounded-md border border-white/1 bg-white/1 px-2.5 py-1.5 text-[13px] text-white placeholder-zinc-500 outline-none transition-all focus:border-sky-400/50 focus:ring-2 focus:ring-sky-400/15"
                            onChange={(e) => setFileName(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                    handleCreateFile(e);
                                    setFileName("");
                                    setCreatingFileIn(null);
                                }
                                if (e.key === "Escape") {
                                    setFileName("");
                                    setCreatingFileIn(null);
                                }
                            }}
                        />
                    </div>
                )
            }

            {/* Rename file */}
            {
                renaming && (
                    <div className='py-1 pl-1'>
                        <motion.input
                            initial={{ opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            autoFocus
                            value={renameValue}
                            placeholder={node?.name}
                            className="w-full rounded-md border border-white/1 bg-white/1 px-2.5 py-1.5 text-[13px] text-white placeholder-zinc-500 outline-none transition-all focus:border-sky-400/50 focus:ring-2 focus:ring-sky-400/15"
                            onChange={(e) => setRenameValue(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                    handleRenameFile();
                                    setRenameValue("");
                                    setRenaming(false);
                                }
                                if (e.key === "Escape") {
                                    setRenameValue("");
                                    setRenaming(false);
                                }
                            }}
                        />
                    </div>
                )
            }

        </div>
    )
};
export default Folder;