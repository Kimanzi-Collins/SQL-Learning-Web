import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ArrowRight, AlertTriangle, Info } from 'lucide-react';
import type { SQLExample } from '../data/sqlCommands';
import SqlCodeBlock from './SqlCodeBlock';
import VisualTable from './VisualTable';

interface CommandCardProps {
  command: SQLExample;
  accentColor: string;
  index: number;
}

export default function CommandCard({ command, accentColor, index }: CommandCardProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      className="rounded-2xl border border-gray-700/40 bg-gray-800/40 backdrop-blur-sm overflow-hidden hover:border-gray-600/60 transition-all duration-300"
      style={{
        boxShadow: expanded ? `0 0 30px ${accentColor}10` : 'none',
      }}
    >
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full px-6 py-5 flex items-center justify-between text-left cursor-pointer group"
      >
        <div className="flex items-center gap-4">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-sm shrink-0"
            style={{ backgroundColor: `${accentColor}25`, color: accentColor }}
          >
            {index + 1}
          </div>
          <div>
            <h3 className="text-lg font-bold text-white group-hover:text-gray-100 transition-colors">
              {command.title}
            </h3>
            <p className="text-sm text-gray-400 mt-0.5">{command.description}</p>
          </div>
        </div>
        <motion.div
          animate={{ rotate: expanded ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="shrink-0 ml-4"
        >
          <ChevronDown className="w-5 h-5 text-gray-400" />
        </motion.div>
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 space-y-5">
              {/* Syntax */}
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">Syntax</div>
                <SqlCodeBlock code={command.syntax} title="syntax.sql" accentColor={accentColor} />
              </div>

              {/* Example */}
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">Example</div>
                <SqlCodeBlock code={command.example} title="example.sql" accentColor={accentColor} />
              </div>

              {/* Explanation */}
              <div className="flex gap-3 p-4 rounded-xl bg-gray-900/60 border border-gray-700/30">
                <Info className="w-5 h-5 shrink-0 mt-0.5" style={{ color: accentColor }} />
                <p className="text-sm text-gray-300 leading-relaxed">{command.explanation}</p>
              </div>

              {/* Visual Demonstration */}
              {(command.visualBefore || command.visualAfter || command.visualResult) && (
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">
                    Visual Demonstration
                  </div>

                  {command.visualResult ? (
                    /* DQL style: source table → result */
                    <div className="space-y-4">
                      {command.visualBefore && (
                        <VisualTable
                          data={command.visualBefore}
                          accentColor={accentColor}
                          label="Source Table"
                        />
                      )}
                      <div className="flex justify-center">
                        <div
                          className="flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold"
                          style={{ backgroundColor: `${accentColor}15`, color: accentColor }}
                        >
                          <ArrowRight className="w-4 h-4" />
                          Query Executed
                        </div>
                      </div>
                      <VisualTable
                        data={command.visualResult}
                        accentColor={accentColor}
                        label="Result"
                      />
                    </div>
                  ) : (
                    /* DDL/DML style: before → after */
                    <div className="space-y-4">
                      {command.visualBefore && (
                        <VisualTable
                          data={command.visualBefore}
                          accentColor="#6b7280"
                          label="Before"
                        />
                      )}
                      {command.visualBefore && command.visualAfter && (
                        <div className="flex justify-center">
                          <div
                            className="flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold"
                            style={{ backgroundColor: `${accentColor}15`, color: accentColor }}
                          >
                            <ArrowRight className="w-4 h-4" />
                            After Execution
                          </div>
                        </div>
                      )}
                      {command.visualAfter && (
                        <VisualTable
                          data={command.visualAfter}
                          accentColor={accentColor}
                          label={command.visualBefore ? 'After' : 'Result'}
                        />
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* Note */}
              {command.note && (
                <div className="flex gap-3 p-4 rounded-xl bg-yellow-500/5 border border-yellow-500/20">
                  <AlertTriangle className="w-5 h-5 text-yellow-500 shrink-0 mt-0.5" />
                  <p className="text-sm text-yellow-200/80">{command.note}</p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
