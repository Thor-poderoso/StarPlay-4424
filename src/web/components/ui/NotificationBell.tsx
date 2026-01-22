import { useState, useEffect } from "react";
import { getNotifications } from "../../lib/gameStore";

export function NotificationBell() {
  const [notifications, setNotifications] = useState(getNotifications());
  const [isOpen, setIsOpen] = useState(false);
  
  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAsRead = (id: number) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const getIcon = (type: string) => {
    switch (type) {
      case "challenge": return "🎯";
      case "ranking": return "📈";
      case "badge": return "🏅";
      case "reward": return "🎁";
      default: return "🔔";
    }
  };

  const formatTime = (date: Date) => {
    const diff = Date.now() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);
    
    if (minutes < 60) return `${minutes}m atrás`;
    if (hours < 24) return `${hours}h atrás`;
    return `${days}d atrás`;
  };

  // Simulate new notification
  useEffect(() => {
    const timer = setTimeout(() => {
      const newNotif = {
        id: Date.now(),
        type: "reward" as const,
        title: "Bônus diário!",
        message: "Você ganhou 50 StarCoins por entrar hoje!",
        timestamp: new Date(),
        read: false,
      };
      setNotifications((prev) => [newNotif, ...prev]);
    }, 10000);
    
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 rounded-lg text-gray-300 hover:text-white hover:bg-white/10 transition-colors"
      >
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
        </svg>
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#EC4899] rounded-full text-xs flex items-center justify-center font-bold animate-pulse">
            {unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 top-12 w-80 max-h-96 overflow-y-auto glass rounded-xl border border-[#8B5CF6]/20 z-50">
            <div className="p-4 border-b border-[#8B5CF6]/20">
              <h3 className="font-bold font-[Orbitron] text-white">Notificações</h3>
            </div>
            <div className="divide-y divide-[#8B5CF6]/10">
              {notifications.length === 0 ? (
                <p className="p-4 text-gray-400 text-center font-[Exo_2]">Sem notificações</p>
              ) : (
                notifications.map((notif) => (
                  <button
                    key={notif.id}
                    onClick={() => markAsRead(notif.id)}
                    className={`w-full p-4 text-left hover:bg-[#8B5CF6]/10 transition-colors ${
                      !notif.read ? "bg-[#8B5CF6]/5" : ""
                    }`}
                  >
                    <div className="flex gap-3">
                      <span className="text-2xl">{getIcon(notif.type)}</span>
                      <div className="flex-1">
                        <p className="font-semibold text-white font-[Exo_2] text-sm flex items-center gap-2">
                          {notif.title}
                          {!notif.read && <span className="w-2 h-2 rounded-full bg-[#8B5CF6]" />}
                        </p>
                        <p className="text-gray-400 text-xs font-[Exo_2]">{notif.message}</p>
                        <p className="text-gray-500 text-xs font-[Exo_2] mt-1">{formatTime(notif.timestamp)}</p>
                      </div>
                    </div>
                  </button>
                ))
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
