import { motion } from "framer-motion";
import clsx from "clsx";

export function ProjectStack() {
  const projects = [
    { id: 1, name: "Project Omega", status: "needs_approval", sub: "Acquisition pending" },
    { id: 2, name: "Velara Estate", status: "active", sub: "Renovation phase" },
    { id: 3, name: "Cyberdyne IPO", status: "active", sub: "Pre-market analysis" },
  ];

  return (
    <div className="flex flex-col gap-[12px]"> 
      {projects.map((p) => (
        <motion.div 
          key={p.id}
          className="w-full relative overflow-hidden backdrop-blur-[10px] rounded-[16px] p-4 flex flex-col justify-center"
          style={{
            backgroundColor: "rgba(255, 255, 255, 0.05)",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.5)"
          }}
        >
          {/* Top Row */}
          <div className="flex justify-between items-start mb-[12px]">
            <h3 className="font-sans font-semibold text-white text-[16px] leading-none tracking-tight">
              {p.name}
            </h3>
            <p className="text-[13px] text-[#888888] font-normal truncate max-w-[120px]">
              {p.sub}
            </p>
          </div>

          {/* Bottom Row (Metadata) */}
          <div className="flex items-center gap-2">
            <div className={clsx(
                "w-[6px] h-[6px] rounded-full", 
                p.status === 'active' ? 'bg-[#00E096] shadow-[0_0_8px_#00E096]' : 'bg-[#FFB946] shadow-[0_0_8px_#FFB946]'
            )} />
            
            <span className="text-[10px] uppercase tracking-[1px] text-[#AAAAAA] font-medium">
              {p.status === 'active' ? 'In Progress' : 'Needs Approval'}
            </span>
          </div>
        </motion.div>
      ))}
    </div>
  );
}