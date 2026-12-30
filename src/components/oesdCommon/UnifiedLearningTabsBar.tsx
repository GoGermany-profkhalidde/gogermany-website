import { BookMarked, Dumbbell, FileCheck2, Info } from 'lucide-react';
import {
  UNIFIED_LEARNING_TABS,
  type UnifiedLearningTabId,
} from '../../utils/unifiedLearningStructureLogic';

interface UnifiedLearningTabsBarProps {
  activeTab: UnifiedLearningTabId;
  onSelectTab: (tab: UnifiedLearningTabId) => void;
  ariaLabel: string;
  testIdPrefix: string;
}

function renderTabIcon(tabId: UnifiedLearningTabId) {
  switch (tabId) {
    case 'lernstoff':
      return <BookMarked className="h-4 w-4 shrink-0" aria-hidden="true" />;
    case 'uebungen':
      return <Dumbbell className="h-4 w-4 shrink-0" aria-hidden="true" />;
    case 'modelltests':
      return <FileCheck2 className="h-4 w-4 shrink-0" aria-hidden="true" />;
    case 'offizielle-infos':
      return <Info className="h-4 w-4 shrink-0" aria-hidden="true" />;
  }
}

export function UnifiedLearningTabsBar({
  activeTab,
  onSelectTab,
  ariaLabel,
  testIdPrefix,
}: UnifiedLearningTabsBarProps) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      data-testid={`${testIdPrefix}-tablist`}
      className="grid grid-cols-2 lg:grid-cols-4 gap-2 bg-[#0A1F44]/60 px-5 sm:px-6 py-3 border-t border-white/15"
    >
      {UNIFIED_LEARNING_TABS.map((tab) => {
        const active = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active}
            data-testid={`${testIdPrefix}-tab-${tab.id}`}
            onClick={() => onSelectTab(tab.id)}
            className={`rounded-xl px-3.5 py-2.5 text-left transition-all cursor-pointer flex items-center gap-2.5 border ${
              active
                ? 'bg-[#D4AF37] text-[#0F2B5B] border-[#FDE68A] shadow-sm'
                : 'bg-white/8 text-white border-white/15 hover:bg-white/15'
            }`}
          >
            <span
              className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                active ? 'bg-[#0F2B5B]/15 text-[#0F2B5B]' : 'bg-white/10 text-[#FDE68A]'
              }`}
            >
              {renderTabIcon(tab.id)}
            </span>
            <span className="min-w-0">
              <span className="block text-xs sm:text-sm font-extrabold leading-tight truncate">
                {tab.labelDe}
              </span>
              <span
                className={`block text-[10px] sm:text-[11px] leading-tight truncate mt-0.5 ${
                  active ? 'text-[#0F2B5B]/85 font-semibold' : 'text-blue-100/85'
                }`}
              >
                {tab.subtitleDe}
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
