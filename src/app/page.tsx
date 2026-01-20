"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";
import { Mic, ArrowUp, X, Check } from "lucide-react";
import { useAppStore } from "@/store/appStore";
import { ProjectStack } from "@/components/ui/ProjectStack";
import { OrderCard } from "@/components/ui/OrderCard";
import BlobScene from "@/components/scene/BlobScene";

export default function Home() {
  const { appState, transcript, messages, startDemo, confirmOrder, reset } = useAppStore();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => setIsMounted(true), []);
  if (!isMounted) return null;

  // [cite: 131] Spring Physics
  const springAnim = { type: "spring", stiffness: 180, damping: 25, mass: 1 };

  return (
    // [cite: 30] Контейнер 100dvh
    <main className="relative w-full h-[100dvh] flex flex-col bg-onyx text-white overflow-hidden">
      <div className="bg-noise" />

      {/* --- ЗОНА 1: ACTIVE PROJECTS (Top) --- */}
      {/* [cite: 35] flex: 0 0 auto */}
      <AnimatePresence>
        {appState === 'idle' && (
          <motion.section 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40, filter: "blur(10px)" }} // [cite: 166]
            transition={{ duration: 0.3 }}
            className="flex-none w-full px-4 pt-safe-top mt-6 z-10"
          >
            <ProjectStack />
          </motion.section>
        )}
      </AnimatePresence>


      {/* --- ЗОНА 2: INITIATION & CHAT (Bottom / Main) --- */}
      {/* [cite: 36] flex: 1. Занимает всё оставшееся место. */}
      <section className="flex-1 relative w-full h-full">

        {/* --- 3D BLOB (AI Avatar) --- */}
        {/* [cite: 124] Layout Projection для морфинга */}
        <motion.div
          layoutId="blob-main"
          transition={springAnim}
          className={clsx(
            "absolute z-10 flex items-center justify-center pointer-events-none",
            appState === 'idle' 
              ? "inset-0 m-auto w-[300px] h-[300px]" // [cite: 70] Строго по центру в Idle
              : "bottom-[40px] left-[24px] w-[60px] h-[60px]" // [cite: 145] Левый нижний угол в Chat
          )}
        >
          <BlobScene />
        </motion.div>


        {/* --- ГЛАВНАЯ КНОПКА (LET'S -> SEND) --- */}
        <motion.button
          layoutId="action-btn"
          transition={springAnim}
          onClick={appState === 'idle' ? startDemo : undefined}
          // [cite: 157] Правый нижний угол в Chat
          className={clsx(
            "absolute z-30 flex items-center justify-center font-bold tracking-[3px] uppercase transition-colors",
            appState === 'idle'
              ? "inset-0 m-auto w-auto h-auto text-xl text-white mt-[120px]" // Чуть ниже сферы
              : "bottom-[40px] right-[24px] w-[64px] h-[64px] bg-white text-black rounded-full shadow-lg"
          )}
        >
          <AnimatePresence mode="popLayout">
            {appState === 'idle' ? (
              <motion.span 
                key="lets-text"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                // [cite: 91] Clean Look: только текст + glow
                className="drop-shadow-[0_0_20px_rgba(255,255,255,0.5)]"
              >
                LET'S
              </motion.span>
            ) : (
              <motion.div key="icon-send" initial={{ scale: 0 }} animate={{ scale: 1 }}>
                {appState === 'listening' ? <Mic className="w-6 h-6 animate-pulse" /> : <ArrowUp className="w-6 h-6" />}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>


        {/* --- ТЕКСТОВЫЙ СТАТУС --- */}
        {/* [cite: 219] Слева от Blob */}
        {appState !== 'idle' && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="absolute bottom-[60px] left-[100px] font-mono text-[10px] text-[#888888] uppercase tracking-widest z-20"
          >
             {appState === 'listening' && "Listening..."}
             {appState === 'processing' && "Processing..."}
             {appState === 'decision' && "Review Order"}
          </motion.div>
        )}


        {/* --- ОКНО ВВОДА (User Request Window) --- */}
        {/* [cite: 240] Над кнопкой Send */}
        <AnimatePresence>
          {appState === 'listening' && transcript && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="absolute bottom-[120px] right-[24px] max-w-[80%] min-w-[200px] bg-[#141414cc] backdrop-blur-[20px] border border-white/10 rounded-[20px] rounded-br-none p-6 shadow-2xl origin-bottom-right z-20"
            >
              <p className="text-[18px] text-white leading-relaxed font-sans">
                {transcript}<span className="animate-pulse text-gold">|</span>
              </p>
            </motion.div>
          )}
        </AnimatePresence>


        {/* --- ИСТОРИЯ ЧАТА --- */}
        {/* [cite: 260] Скролл зона */}
        {appState !== 'idle' && (
           <div className="absolute inset-0 px-6 pt-[100px] pb-[200px] overflow-y-auto no-scrollbar z-10 flex flex-col justify-end">
              <div className="flex flex-col gap-6">
                {messages.map((msg) => (
                  <motion.div 
                    key={msg.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={clsx("w-full flex", msg.role === 'user' ? 'justify-end' : 'justify-start')}
                  >
                     {msg.type === 'order' ? (
                       <OrderCard />
                     ) : (
                       <div className={clsx(
                         "max-w-[85%] text-[16px]",
                         // [cite: 270] AI сообщения без фона, User с фоном
                         msg.role === 'user' 
                           ? "bg-[#1A1A1A] text-white p-4 rounded-2xl rounded-br-none" 
                           : "bg-transparent text-[#E0E0E0] p-0"
                       )}>
                         {msg.text}
                       </div>
                     )}
                  </motion.div>
                ))}
              </div>
           </div>
        )}

        {/* --- PANEL DECISION (EXECUTE) --- */}
        <AnimatePresence>
          {appState === 'decision' && (
             <motion.div 
               initial={{ y: "100%" }} animate={{ y: "0%" }}
               className="absolute bottom-0 left-0 w-full h-[100px] bg-onyx/90 backdrop-blur-xl border-t border-white/10 flex items-center px-6 gap-4 z-40"
             >
                <button onClick={reset} className="flex-1 h-12 rounded-full border border-white/20 text-gray-400 font-mono text-xs hover:bg-white/5 uppercase">
                  Reject
                </button>
                <button onClick={confirmOrder} className="flex-[2] h-12 rounded-full bg-gold-gradient text-black font-bold tracking-widest text-sm shadow-[0_0_20px_rgba(212,175,55,0.4)] flex items-center justify-center gap-2">
                  EXECUTE <Check className="w-4 h-4" />
                </button>
             </motion.div>
          )}
        </AnimatePresence>

      </section>

      {/* Кнопка закрытия */}
      {appState !== 'idle' && (
        <button onClick={reset} className="absolute top-12 right-6 w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/50 backdrop-blur-md z-50">
          <X className="w-5 h-5" />
        </button>
      )}
    </main>
  );
}