import React, { useState } from "react";
import { Target } from "../types";
import { Target as TargetIcon, Plus, Trash2, Globe, ShieldAlert, Download } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface TargetManagerProps {
  targets: Target[];
  onAddTarget: (host: string) => void;
  onRemoveTarget: (id: string) => void;
}

export default function TargetManager({ targets, onAddTarget, onRemoveTarget }: TargetManagerProps) {
  const [newHost, setNewHost] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newHost.trim()) return;

    // Basic validation
    const clean = newHost.trim();
    if (targets.some(t => t.host.toLowerCase() === clean.toLowerCase())) {
      setError("Target already exists in registry.");
      return;
    }

    onAddTarget(clean);
    setNewHost("");
    setError("");
  };

  const handleExportDossier = () => {
    const dossierData = {
      backupTimestamp: new Date().toISOString(),
      generator: "THOR RED OPS COMMAND CENTER v4.0",
      classification: "SECRET // SECURE TARGET INFRASTRUCTURE DOSSIER",
      targetsCount: targets.length,
      dossierMeta: {
        clearanceLevel: "ADMINISTRATIVE FORCE OVERRIDE",
        operationName: "FULL KILLCHAIN ENUMERATION RANGE",
        zoneClassification: "CRITICAL WEB ASSETS & DMZ DM-NODES"
      },
      targets: targets.map(t => ({
        id: t.id,
        host: t.host,
        type: t.type,
        addedAt: t.addedAt,
        networkZone: t.type === "IP" ? "EXTERIOR HOST INTERFACE" : "PUBLIC RECON GATEWAY",
        exploitAvenues: [
          "Origin Exposure Diagnostics via DNS resolv mapping",
          "Advanced WAF bypass via JA3 fingerprint rotation",
          "Blind Parameter Injection on database entrypoints"
        ],
        defenseActionItems: [
          "Sanitize query variables matching direct regex filters ('|--|UNION|SELECT|SLEEP).",
          "Restrict absolute host headers to prevent host-header poisoning."
        ]
      }))
    };

    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(dossierData, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `thor_target_registry_dossier_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div id="target-manager-card" className="bg-[#111114] border border-neutral-800 rounded-xl p-5 shadow-xl relative overflow-hidden">
      {/* Visual cyber mesh pattern in background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(239,68,68,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(239,68,68,0.01)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />

      <div className="flex items-center justify-between border-b border-neutral-800 pb-3 mb-4 relative z-10 gap-2">
        <div className="flex items-center space-x-2.5 min-w-0">
          <div className="p-1.5 bg-red-950/30 rounded-lg text-red-500 border border-red-900/30 shrink-0">
            <TargetIcon className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <h2 className="font-sans font-medium text-white tracking-wide truncate">Target Server Registry</h2>
            <p className="text-[10px] font-mono text-neutral-400 truncate">Preloaded Active Scope Nodes</p>
          </div>
        </div>
        <div className="flex items-center space-x-1.5 shrink-0">
          <button
            type="button"
            onClick={handleExportDossier}
            className="text-[10px] font-mono bg-neutral-900 hover:bg-neutral-850 text-neutral-300 hover:text-red-400 border border-neutral-800 hover:border-red-950 px-2 py-1 rounded transition-all cursor-pointer flex items-center gap-1"
            title="Export full target dossier backup to JSON file"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Export Dossier</span>
          </button>
          <span className="text-[10px] font-mono bg-red-950/40 text-red-400 px-2 py-0.5 rounded-full border border-red-900/40">
            {targets.length} Nodes
          </span>
        </div>
      </div>

      {/* Target input form */}
      <form onSubmit={handleSubmit} className="mb-4 relative z-10">
        <div className="flex flex-row gap-2">
          <div className="relative flex-1">
            <input
              type="text"
              value={newHost}
              onChange={(e) => setNewHost(e.target.value)}
              placeholder="e.g. staging.rh420.xyz"
              className="w-full h-10 bg-[#0c0c0e] border border-neutral-800 text-neutral-200 placeholder-neutral-500 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-red-900/60 transition-colors font-mono"
            />
          </div>
          <button
            type="submit"
            className="h-10 bg-red-950/40 hover:bg-red-900/40 text-red-400 border border-red-900/40 hover:border-red-700/50 rounded-lg px-4 flex items-center justify-center transition-all cursor-pointer shrink-0"
          >
            <Plus className="w-4 h-4 mr-1" />
            <span className="text-xs font-mono">Scope</span>
          </button>
        </div>
        {error && (
          <p className="text-[10px] text-red-500 mt-1.5 font-mono flex items-center">
            <ShieldAlert className="w-3 h-3 mr-1" /> {error}
          </p>
        )}
      </form>

      {/* Targets List */}
      <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1 relative z-10 scrollbar-thin scrollbar-thumb-neutral-800">
        <AnimatePresence initial={false}>
          {targets.map((target) => (
            <motion.div
              key={target.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="flex items-center justify-between bg-[#0c0c0e] border border-neutral-900/80 rounded-lg p-2.5 hover:border-neutral-800 transition-all group min-h-[48px]"
            >
              <div className="flex items-center space-x-3 min-w-0 flex-1">
                <div className={`p-1.5 rounded shrink-0 ${target.type === "IP" ? "bg-blue-950/20 text-blue-400 border border-blue-950" : "bg-purple-950/20 text-purple-400 border border-purple-950"}`}>
                  <Globe className="w-3.5 h-3.5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-mono text-neutral-200 truncate tracking-wide selection:bg-red-500 selection:text-black">
                    {target.host}
                  </p>
                  <p className="text-[9px] font-mono text-neutral-500 uppercase tracking-widest truncate">
                    {target.type} • ADDED {new Date(target.addedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
              
              {/* Visible always on touch devices, and on hover on desktops */}
              <button
                onClick={() => onRemoveTarget(target.id)}
                className="opacity-100 md:opacity-0 md:group-hover:opacity-100 w-11 h-11 md:w-8 md:h-8 flex items-center justify-center text-neutral-500 hover:text-red-400 hover:bg-red-950/30 rounded-lg transition-all cursor-pointer shrink-0 ml-2"
                title="Remove node from active scan range"
              >
                <Trash2 className="w-4 h-4 md:w-3.5 md:h-3.5" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>

        {targets.length === 0 && (
          <div className="text-center py-6 border border-dashed border-neutral-900 rounded-lg">
            <p className="text-xs font-mono text-neutral-500">No active scope nodes loaded.</p>
          </div>
        )}
      </div>
    </div>
  );
}
