import { AnimatePresence, motion } from 'motion/react'
import React, { useEffect, useState } from 'react'
import { getFileIcon } from '../utils/customizeIcon'
import { Check, Circle, Loader2, Save, X } from 'lucide-react'
import { updateFile } from '../features/file';
import MonacoEditor from '@monaco-editor/react';


const Editior = ({
    activeTab,
    openTabs,
    setActiveTab,
    setOpenTabs
}) => {

    useEffect(() => {
        setCode(activeTab?.content);
    }, [activeTab]);

    const [saving, setSaving] = useState(false);
    const [justSaved, setJustSave] = useState(false);
    const [code, setCode] = useState("");

    const handleCloseTabs = (e, id) => {
        e.stopPropagation();
        const result = openTabs.filter(tab => tab._id != id);
        setOpenTabs(result);
        if(activeTab?._id == id){
            setActiveTab(result.length?result[result.length-1] : null);
        }
    }

    if(!activeTab){
        return <div className='flex flex-1 flex-col items-center justify-center gap-3 bg-[#0a0a0c] text-zinc-600'>
            <div className='flex h-14 w-14 items-center justify-center rounded-2xl border border-white/6 bg-white/2'>
                <Circle size={22} className='text-shadow-zinc-700' />
            </div>
            <div className='flex flex-col items-center gap-1'> 
                <span className='text-sm font-medium'>No File Selected!</span>
                <span className='text-xs text-zinc-600'>Select a file Explorer to start editing</span>
            </div>
        </div>
    }

    const save = async () => {
        if (!activeTab) return;
        try {
            setSaving(true);
            await updateFile({ name: activeTab?.name, content: code, id: activeTab?._id });
            setActiveTab({ ...activeTab, content: code });
            setOpenTabs((tabs) => tabs.map((tab) => tab._id == activeTab._id ? { ...tab, content: code } : tab));
            setSaving(false);
            setJustSave(true);
            setTimeout(() => {
                setJustSave(false);
            }, 1500);
        } catch (error) {
            setSaving(false);
            console.log(error);
        }
    }

    const ActiveIcon = getFileIcon(activeTab?.name).icon;
    const ActiveColor = getFileIcon(activeTab?.
    name).color;

    

    return (
        <div className='flex flex-1 flex-col overflow-hidden bg-zinc-50 dark:bg-[#0a0a0c] transition-colors duration-200'>
            <div className='flex h-10 shrink-0 items-center overflow-x-auto border-b border-zinc-200/80 bg-zinc-100/80 dark:border-white/6 dark:bg-[#111113]/90 backdrop-blur-md scrollbar-none'>
                <AnimatePresence initial={false}>
                    {openTabs.map((tab) => {
                        const active = (activeTab?._id == tab?._id)
                        const { icon: Icon, color } = getFileIcon(tab.name)
                        return (
                            <motion.div
                                key={tab._id}
                                initial={{ opacity: 0, y: -4 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, width: 0 }}
                                transition={{ duration: 0.15 }}
                                onClick={() => setActiveTab(tab)}
                                className={`group relative flex h-full shrink-0 cursor-pointer items-center gap-2 border-r border-zinc-200/70 px-3.5 select-none transition-colors duration-150 dark:border-white/6 ${active
                                    ? 'bg-white text-zinc-900 font-medium dark:bg-[#0a0a0c] dark:text-zinc-100'
                                    : 'text-zinc-500 hover:bg-zinc-200/50 hover:text-zinc-800 dark:text-zinc-400 dark:hover:bg-white/3 dark:hover:text-zinc-200'
                                    }`}>
                                <Icon size={14} className={`shrink-0 ${color}`} />
                                <span className='text-[13px] truncate max-w-35'>{tab.name}</span>

                                <button
                                    type="button"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        handleCloseTabs(e, tab?._id);
                                    }}
                                    className={`ml-1 flex h-4 w-4 items-center justify-center rounded-sm transition-all cursor-pointer ${active
                                        ? 'text-zinc-500 hover:bg-zinc-200/80 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-white'
                                        : 'opacity-0 group-hover:opacity-100 text-zinc-400 hover:bg-zinc-300/70 hover:text-zinc-900 dark:text-zinc-500 dark:hover:bg-white/10 dark:hover:text-zinc-200'
                                        }`}>
                                    <X size={13} />
                                </button>
                                {active && (
                                    <motion.div
                                        layoutId="active-editor-tab-line"
                                        className='absolute inset-x-0 bottom-0 h-0.5 bg-linear-to-r from-sky-500 to-violet-500 dark:from-sky-400 dark:to-violet-400'
                                        transition={{ duration: 0.2, ease: "easeOut" }} />
                                )}
                            </motion.div>
                        )
                    })}
                </AnimatePresence>
            </div>

            <div className='flex shrink-0 items-center gap-3 border-b border-white/6 px-4 h-10'>

                <div className='flex items-center gap-2 text-zinc-400'>
                    <ActiveIcon size={14} className={`${ActiveColor}`} />
                    <span className='text-[13px]'>{activeTab?.name}</span>
                </div>

                <motion.div
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={save}
                    disabled={saving}
                    className='flex items-center gap-2 rounded-lg bg-linear-to-b from-sky-500 to-sky-600 px-3 py-1.5 text-xs font-medium text-white shadow-[0_1px_0_rgba(255,255,255,0.2)_inset] transition-colors hover:from-sky-400 hover:to-sky-500 disabled:cursor-not-allowed disabled:opacity-40'
                >
                    <AnimatePresence initial={false} mode='wait'>
                        {
                            (
                                saving ? (
                                    <motion.span
                                        key="saving"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className='flex items-center gap-2'>
                                        <Loader2 size={10} className='animate-spin' />
                                        Saving...
                                    </motion.span>
                                ) : justSaved ? (
                                    <motion.span
                                        key="saved"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }} className='flex items-center gap-2'>
                                        <Check size={10} />
                                        Saved
                                    </motion.span>
                                ) : (
                                    <motion.span
                                        key="saved"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }} className='flex items-center gap-2' >
                                        <Save size={10}
                                        />
                                        Save
                                    </motion.span>
                                )
                            )
                        }
                    </AnimatePresence>
                </motion.div>
            </div>

            <div className='min-h-0 flex-1'>
                <MonacoEditor
                    height="100%"
                    theme='vs-dark'
                    language={activeTab?.language || "textfile"}
                    value={code}
                    onChange={(value) => setCode(value || "")}
                    options={{
                        fontSize: 14,
                        automaticLayout: true,
                        minimap: { enabled: false},
                        wordWrap: "on",
                        scrollBeyondLastLine: false,
                        padding: { top: 12 },
                    }}
                />
            </div>

        </div>
    )
}

export default Editior
