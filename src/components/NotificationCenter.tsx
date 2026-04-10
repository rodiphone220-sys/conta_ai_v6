import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Bell, 
  X, 
  ShieldAlert, 
  RefreshCw, 
  CheckCircle2, 
  ShieldQuestion, 
  Info,
  ChevronRight,
  Trash2
} from "lucide-react";

export interface Notification {
  id: string;
  type: 'alert' | 'update' | 'success' | 'info';
  title: string;
  description: string;
  time: string;
  read: boolean;
}

interface NotificationCenterProps {
  notifications: Notification[];
  onMarkAsRead: (id: string) => void;
  onClearAll: () => void;
}

export function NotificationCenter({ notifications, onMarkAsRead, onClearAll }: NotificationCenterProps) {
  const [isOpen, setIsOpen] = useState(false);
  const unreadCount = notifications.filter(n => !n.read).length;

  const getIcon = (type: Notification['type']) => {
    switch (type) {
      case 'alert': return <ShieldAlert className="text-rose-500" size={18} />;
      case 'update': return <RefreshCw className="text-blue-500" size={18} />;
      case 'success': return <CheckCircle2 className="text-emerald-500" size={18} />;
      case 'info': return <Info className="text-amber-500" size={18} />;
    }
  };

  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 text-slate-400 hover:text-brand-navy relative transition-colors"
      >
        <Bell size={20} />
        {unreadCount > 0 && (
          <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-red-500 text-white text-[10px] font-bold flex items-center justify-center rounded-full border-2 border-white animate-bounce">
            {unreadCount}
          </span>
        )}
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <div 
              className="fixed inset-0 z-30" 
              onClick={() => setIsOpen(false)} 
            />
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              className="absolute right-0 mt-4 w-80 md:w-96 bg-white rounded-3xl shadow-2xl border border-slate-200 z-40 overflow-hidden"
            >
              <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                <div>
                  <h3 className="font-bold text-brand-navy">Notificaciones</h3>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Alertas del Sistema</p>
                </div>
                <div className="flex items-center gap-2">
                  {notifications.length > 0 && (
                    <button 
                      onClick={onClearAll}
                      className="p-2 text-slate-400 hover:text-rose-500 transition-colors"
                      title="Limpiar todo"
                    >
                      <Trash2 size={16} />
                    </button>
                  )}
                  <button 
                    onClick={() => setIsOpen(false)}
                    className="p-2 text-slate-400 hover:text-brand-navy transition-colors"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>

              <div className="max-h-[400px] overflow-y-auto custom-scrollbar">
                {notifications.length > 0 ? (
                  <div className="divide-y divide-slate-50">
                    {notifications.map((notification) => (
                      <div 
                        key={notification.id}
                        onClick={() => onMarkAsRead(notification.id)}
                        className={`p-4 flex gap-4 hover:bg-slate-50 transition-all cursor-pointer group ${!notification.read ? 'bg-brand-navy/5' : ''}`}
                      >
                        <div className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${
                          notification.type === 'alert' ? 'bg-rose-50' : 
                          notification.type === 'update' ? 'bg-blue-50' : 
                          notification.type === 'success' ? 'bg-emerald-50' : 'bg-amber-50'
                        }`}>
                          {getIcon(notification.type)}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <p className={`text-sm font-bold ${!notification.read ? 'text-brand-navy' : 'text-slate-600'}`}>
                              {notification.title}
                            </p>
                            <span className="text-[10px] text-slate-400 whitespace-nowrap">{notification.time}</span>
                          </div>
                          <p className="text-xs text-slate-500 mt-1 line-clamp-2">{notification.description}</p>
                        </div>
                        <ChevronRight size={14} className="text-slate-300 group-hover:text-brand-navy transition-colors self-center" />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-12 text-center">
                    <div className="h-16 w-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300">
                      <Bell size={32} />
                    </div>
                    <p className="text-sm font-bold text-slate-400">No tienes notificaciones</p>
                    <p className="text-xs text-slate-400 mt-1">Todo está bajo control por ahora.</p>
                  </div>
                )}
              </div>

              {notifications.length > 0 && (
                <div className="p-4 bg-slate-50 border-t border-slate-100 text-center">
                  <button className="text-xs font-bold text-brand-navy hover:text-brand-gold transition-colors">
                    Ver todas las alertas históricas
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
