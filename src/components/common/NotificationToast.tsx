import React from 'react';
import { useApp } from '../../context/AppContext';
import { CheckCircle2, Info, AlertTriangle, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const NotificationToast: React.FC = () => {
  const { notifications, removeNotification } = useApp();

  return (
    <div className="fixed bottom-6 left-6 z-50 flex flex-col gap-2 max-w-md w-full pointer-events-none">
      <AnimatePresence>
        {notifications.map((n) => (
          <motion.div
            key={n.id}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, x: -50, scale: 0.9 }}
            className={`pointer-events-auto p-4 rounded-xl shadow-lg border flex items-start gap-3 backdrop-blur-md ${
              n.type === 'success'
                ? 'bg-emerald-950/90 border-emerald-700 text-emerald-100'
                : n.type === 'warning'
                ? 'bg-amber-950/90 border-amber-700 text-amber-100'
                : 'bg-neutral-900/90 border-neutral-700 text-neutral-100'
            }`}
          >
            <div className="mt-0.5 shrink-0">
              {n.type === 'success' && <CheckCircle2 className="w-5 h-5 text-emerald-400" />}
              {n.type === 'warning' && <AlertTriangle className="w-5 h-5 text-amber-400" />}
              {n.type === 'info' && <Info className="w-5 h-5 text-sky-400" />}
            </div>
            <div className="flex-1 text-sm font-medium pr-2">
              <p>{n.message}</p>
              <span className="text-[10px] opacity-75 mt-1 block">{n.timestamp}</span>
            </div>
            <button
              onClick={() => removeNotification(n.id)}
              className="p-1 hover:bg-white/10 rounded-md transition-colors text-white/70 hover:text-white"
              aria-label="Fechar notificação"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
