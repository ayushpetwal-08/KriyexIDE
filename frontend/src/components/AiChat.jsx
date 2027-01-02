import { Bot, FileMinus, FilePen, FilePlus2, FolderPlus, Loader2, Send, Sparkles, TerminalSquare, User } from 'lucide-react'
import { AnimatePresence, color, motion } from 'motion/react';
import React, { useState } from 'react'

const TOOL_META = {
    folder_created: { icon: FolderPlus, color: "text-sky-400", label: "Created folder" },
    file_created: { icon: FilePlus2, color: "text-emerald-400", label: "Created file" },
    file_updated: { icon: FilePen, color: "text-amber-400", label: "Updated file" },
    file_deleted: { icon: FileMinus, color: "text-red-400", label: "File deleted" },
}

const ToolBadge = ({ toolType, detail }) => {
    const meta = TOOL_META[toolType];
    if (!meta) return null;
    const Icon = meta.icon;
    return (
        <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            className='flex items-center justify-center'
        >
            <div className='flex items-center gap-1.5 rounded-full border border-white/8 bg-white/3 px-3 py-1 text-[11.5px] text-zinc-400'>
                <Icon size={14} className={`${meta.icon}`} />
                <span>{meta.label}</span>
                {detail && <span className='text-zinc-600'>&middot;{detail}</span>}
            </div>
        </motion.div>
    )
}

const AiChat = ({ projectId, history = [], reloadTree }) => {
    const [messages, setMessages] = useState([]);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const onEvent = async (toolType, data) => {
        if (toolType == "file_created") {
            reloadTree();
            setMessages((prev) => [...prev, { role: "tool", toolType: "file_created", detail: data.file?.name }])
        }
        if (toolType == "file_updated") {
            reloadTree();
            setMessages((prev) => [...prev, { role: "tool", toolType: "file_updated", detail: data.file?.name }])
        }
        if (toolType == "file_deleted") {
            reloadTree();
            setMessages((prev) => [...prev, { role: "tool", toolType: "file_deleted", detail: data.file?.name }])
        }
        if (toolType == "folder_created") {
            reloadTree();
            setMessages((prev) => [...prev, { role: "tool", toolType: "folder_created", detail: data.folder?.name }])
        }
        if (toolType == "message") {
            reloadTree();
            const content = data.content;
            if (!content) return;
            setMessages((prev) => {
                let copy = [...prev];
                let last = copy[copy.length - 1];
                if(last?.role == "assistant"){
                copy[copy.length-1] = {...last, content};
                }else{
                    copy.push({role: "assistant", content})
                }
                return copy;
            })
            return;
        }  
        if(toolType == "error"){
            throw new Error(data.message || "Ai error");
        }
    }

    const handleChat = async () => {
        setLoading(true);
        try {
            setMessages((prev) => [...prev, { role: "user", content: message }]);
            let msg = message;
            setMessage("");
            history = messages;
            const response = await fetch(`${import.meta.env.VITE_SERVER_URL}/api/ai/chat`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "text/event-stream"
                },
                credentials: 'include',
                body: JSON.stringify({
                    projectId,
                    message: msg,
                    history
                })
            });
            if (!response.ok) {
                let msg = "Ai Request failed";
                try {
                    const data = await response.json();
                    msg = data?.message || msg
                } catch {
                    throw new Error(msg);
                }
            }
            if (!response.body) {
                throw new Error("Ai streaming not supported.");
            }

            const reader = response.body.getReader();
            const decoder = new TextDecoder();
            let buffer = "";
            try {
                while (true) {
                    const { value, done } = await reader.read();
                    if (done) {
                        break;
                    }
                    buffer += decoder.decode(value, { stream: true });
                    const events = buffer.split("\n\n");
                    buffer = events.pop() || "";

                    for (const eventText of events) {
                        if (!eventText.trim()) {
                            continue;
                        }
                        let eventType = "message";
                        let dataText = "";
                        for (const line of eventText.split("\n")) {
                            if (line.startsWith("event:")) {
                                eventType = line.slice(6).trim();
                            }
                            if (line.startsWith("data:")) {
                                dataText += line.slice(5).trim();
                            }
                        }
                        if (!dataText) {
                            continue;
                        }

                        let data;
                        try {
                            data = JSON.parse(dataText);
                        } catch (error) {
                            data = {
                                content: dataText
                            }
                        }
                        onEvent(eventType, data);
                    }
                }
            } finally {
                reader.releaseLock();
            }

        } catch (error) {
            console.log("ERORR  RR", error);
            return null;
        } finally {
            setLoading(false); 
        }
    }

    return (
        <aside className="relative flex h-full w-full shrink-0 flex-col overflow-hidden bg-white/85 text-slate-900 backdrop-blur-xl transition-colors duration-200 dark:bg-[#0b0c10]/90 dark:text-slate-100 md:w-80 lg:w-[340px]">

            {/* Header */}
            <div className="flex h-12 shrink-0 items-center justify-between border-b border-slate-200/80 px-4 dark:border-white/[0.07]">
                <div className="flex items-center gap-2.5">
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg border border-indigo-500/20 bg-indigo-500/10 text-indigo-600 dark:border-indigo-400/25 dark:bg-indigo-500/15 dark:text-indigo-300">
                        <Bot size={15} strokeWidth={2.2} />
                    </div>
                    <span className="text-[13px] font-semibold tracking-tight text-slate-800 dark:text-slate-100">
                        KriyexIDE AI
                    </span>
                </div>
                <span className="flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium text-emerald-600 dark:border-emerald-400/20 dark:bg-emerald-500/10 dark:text-emerald-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    Chat
                </span>
            </div>

            {/* Messages Area */}
            <div className="min-h-0 flex-1 space-y-3 overflow-y-auto px-4 py-4 [scrollbar-color:rgba(100,116,139,0.28)_transparent] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-slate-300/80 dark:[&::-webkit-scrollbar-thumb]:bg-white/10">
                {messages.length == 0 && (
                    <div className="mt-12 flex flex-col items-center px-4 text-center">
                        <div className="relative mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-slate-200/90 bg-gradient-to-b from-white to-slate-50 shadow-[0_8px_22px_-8px_rgba(15,23,42,0.12)] dark:border-white/[0.1] dark:from-[#161923] dark:to-[#101219] dark:shadow-[0_12px_28px_-10px_rgba(0,0,0,0.7)]">
                            <div className="pointer-events-none absolute inset-0 rounded-2xl bg-indigo-500/10 blur-md dark:bg-indigo-500/15" />
                            <Sparkles size={22} className="relative z-10 text-indigo-500 dark:text-indigo-400" />
                        </div>
                        <p className="text-[14px] font-semibold tracking-tight text-slate-800 dark:text-slate-100">
                            What do you want to build?
                        </p>
                        <p className="mt-1.5 max-w-[210px] text-[12px] leading-relaxed text-slate-500 dark:text-slate-400">
                            Ask me to create or modify files.
                        </p>
                    </div>
                )}

                <AnimatePresence initial={false}>
                    {messages.map((msg, i) => {
                        if (msg.role == "tool") {
                            return (
                                <ToolBadge toolType={msg.toolType} detail={msg.detail} />
                            )
                        }
                        const isUser = msg.role == "user";
                        return (
                            <motion.div 
                            key={i}
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.15 }}
                            className={`flex items-start gap-2 ${isUser ? "flex-row-reverse" : ""}`}
                            >
                                <div className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${isUser ? "bg-indigo-500/10 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400" : "bg-slate-200/70 text-slate-600 dark:bg-white/10 dark:text-slate-400"}`}>
                                    {isUser ? <User size={12} /> : <Bot size={12} />}
                                </div>
                                <div className={`max-w-[85%] rounded-xl px-3 py-2 text-[13px] leading-relaxed ${isUser ? "bg-indigo-500/10 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400" : msg.error ? "bg-red-100/70 text-red-600 dark:bg-red-500/15 dark:text-red-400" : "bg-slate-200/70 text-slate-600 dark:bg-white/10 dark:text-slate-400"}`}>
                                    <p className='whitespace-pre-wrap leading-relaxed'>{msg.content}</p>
                                </div>
                            </motion.div>
                        )
                    })}
                </AnimatePresence>
                {loading && (
                    <div className='flex items-center justify-center gap-2 pl-8 text-xs text-zinc-500 dark:*:text-zinc-400'>
                        <Loader2 size={13} className="mr-2 animate-spin" />
                        <span>Ai is working...</span>
                    </div>
                )}
            </div>

            {/* Composer */}
            <div className="shrink-0 border-t border-slate-200/80 bg-white/60 p-3 backdrop-blur-md dark:border-white/[0.07] dark:bg-[#090a0e]/70">
                <div className="flex items-end gap-2 rounded-xl border border-slate-200/90 bg-white p-2 shadow-[0_2px_8px_-4px_rgba(15,23,42,0.08)] transition-all duration-150 focus-within:border-indigo-500/50 focus-within:ring-2 focus-within:ring-indigo-500/15 dark:border-white/[0.1] dark:bg-[#12141b] dark:shadow-none dark:focus-within:border-indigo-400/50 dark:focus-within:ring-indigo-500/15">
                    <textarea
                        onChange={(e) => setMessage(e.target.value)}
                        value={message}
                        placeholder="Ask AI to build something..."
                        rows={2}
                        className="flex-1 resize-none bg-transparent px-1.5 py-1 text-[13px] leading-relaxed text-slate-800 outline-none placeholder:text-slate-400 dark:text-slate-100 dark:placeholder:text-slate-500"
                    />
                    <motion.button
                        type="button"
                        onClick={handleChat}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.94 }}
                        disabled={loading}
                        aria-label="Send message"
                        className="flex h-8.5 w-8.5 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-gradient-to-b from-indigo-500 to-indigo-600 text-white shadow-[0_4px_12px_-3px_rgba(99,102,241,0.5),inset_0_1px_0_rgba(255,255,255,0.2)] transition-all hover:from-indigo-400 hover:to-indigo-500 disabled:cursor-not-allowed disabled:opacity-40"
                    >   
                        {loading ? <Loader2 size={13} className="animate-spin" /> : <Send size={13} />}
                    </motion.button>
                </div>
            </div>
        </aside>
    )
}

export default AiChat
