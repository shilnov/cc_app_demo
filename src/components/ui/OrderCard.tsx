import { motion } from "framer-motion";

export function OrderCard() {
  return (
    <motion.div 
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="w-full max-w-sm rounded-xl p-5 my-4 relative overflow-hidden"
      style={{
        border: "1px solid rgba(255, 215, 0, 0.3)",
        background: "linear-gradient(to bottom right, #111111, #000000)",
        boxShadow: "0 0 20px rgba(255, 215, 0, 0.1)"
      }}
    >
      {/* Header */}
      <div className="flex justify-between items-center mb-4 border-b border-white/10 pb-2">
        <span className="text-[10px] font-mono uppercase text-gold tracking-widest">
          // EXECUTION ORDER
        </span>
        <span className="text-[10px] font-mono text-[#555]">#REQ-884</span>
      </div>

      {/* Body */}
      <p className="text-[16px] text-white mb-5 leading-relaxed font-sans">
        Acquire majority stake in Project Alpha. Budget cap: $50M. Execute via Singapore entity.
      </p>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 gap-4 text-xs font-mono">
          <div>
            <span className="block text-[10px] text-gray-500 mb-1">BUDGET CAP</span>
            <span className="text-white text-sm font-bold">$50,000,000</span>
          </div>
          <div>
            <span className="block text-[10px] text-gray-500 mb-1">RISK LEVEL</span>
            <span className="text-[#FFB946] text-sm font-bold">MEDIUM</span>
          </div>
      </div>
    </motion.div>
  );
}