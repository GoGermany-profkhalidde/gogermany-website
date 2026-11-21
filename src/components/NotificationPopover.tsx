import { Bell, CheckCheck, X } from 'lucide-react';
import type { ExamLevel, SiteNotification } from '../types/exam';

interface NotificationPopoverProps {
  open: boolean;
  notifications: SiteNotification[];
  onClose: () => void;
  onMarkAllRead: () => void;
  onSelectLevel: (level: ExamLevel) => void;
}

export function NotificationPopover({
  open,
  notifications,
  onClose,
  onMarkAllRead,
  onSelectLevel,
}: NotificationPopoverProps) {
  if (!open) return null;

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div
      role="dialog"
      aria-label="Benachrichtigungen"
      className="fixed right-4 top-16 z-50 w-[min(24rem,calc(100vw-2rem))] rounded-xl border border-slate-200 bg-white text-slate-900 shadow-xl"
    >
      <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
        <div className="flex items-center gap-2">
          <Bell className="h-4 w-4 text-[#C81E1E]" aria-hidden="true" />
          <h2 className="font-display text-sm font-semibold text-[#162647]">
            Benachrichtigungen
          </h2>
          {unreadCount > 0 && (
            <span className="text-xs font-medium text-[#C81E1E] tabular-nums">
              · {unreadCount} neu
            </span>
          )}
        </div>
        <div className="flex items-center gap-1">
          {unreadCount > 0 && (
            <button
              type="button"
              onClick={onMarkAllRead}
              className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-[#162647]"
            >
              <CheckCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Alle gelesen
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Benachrichtigungen schließen"
            className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-[#162647]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="max-h-96 divide-y divide-slate-100 overflow-y-auto">
        {notifications.length === 0 ? (
          <p className="px-4 py-6 text-center text-sm text-slate-500">
            Keine aktuellen Mitteilungen vorhanden.
          </p>
        ) : (
          notifications.map((item) => (
            <div
              key={item.id}
              className={`px-4 py-3.5 transition-colors ${
                item.read ? 'bg-white' : 'bg-amber-50/50'
              }`}
            >
              <div className="flex items-baseline justify-between gap-2">
                <p className="text-sm font-semibold text-slate-900">{item.title}</p>
                <span className="shrink-0 text-xs text-slate-400">{item.date}</span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">{item.body}</p>
              {item.level && (
                <button
                  type="button"
                  onClick={() => {
                    onSelectLevel(item.level!);
                    onClose();
                  }}
                  className="mt-2 inline-flex items-center text-xs font-semibold text-[#162647] hover:text-[#C81E1E] hover:underline focus-visible:outline-2 focus-visible:outline-[#162647]"
                >
                  Zu TELC {item.level} wechseln →
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
