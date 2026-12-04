import { useEffect, useState } from 'react';
import { BookOpen, Sparkles, Trophy } from 'lucide-react';
import { DreidelGame } from './DreidelGame';
import { ChanukahStoryTrivia } from './ChanukahStoryTrivia';
import { ShareModuleButton } from './ShareModuleButton';

export type FamilyTabId = 'dreidel' | 'story' | 'trivia';

interface FamilyTableHubProps {
  requestedTab?: FamilyTabId | null;
}

export function FamilyTableHub({ requestedTab }: FamilyTableHubProps = {}) {
  const [tab, setTab] = useState<FamilyTabId>(() => requestedTab ?? 'dreidel');

  useEffect(() => {
    if (requestedTab) {
      setTab(requestedTab);
    }
  }, [requestedTab]);

  const tabTitle =
    tab === 'dreidel'
      ? 'Dreidel & Gelt Game'
      : tab === 'story'
      ? 'Illustrated Chanukah Story'
      : 'Family Chanukah Trivia';

  return (
    <section
      id="family-table"
      className="no-print py-10 sm:py-14 lg:py-20 border-t border-[#E2DBD0] scroll-mt-4 md:scroll-mt-16"
      aria-labelledby="family-table-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-[11px] sm:text-xs font-medium tracking-widest uppercase text-[#57534E] mb-2">
              HALF-HOUR BY THE MENORAH · FAMILY TABLE
            </p>
            <h2
              id="family-table-heading"
              className="text-2xl sm:text-3xl lg:text-4xl font-serif font-medium text-[#1C1917] tracking-tight"
            >
              Dreidel, Story &amp; Family Trivia
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#57534E] leading-relaxed">
              Gather around the glowing candles with a playable family dreidel &amp; gelt Tzedakah tracker, the illustrated Chanukah story, and trivia for all ages.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 self-start lg:self-auto">
            <div
              className="inline-flex flex-wrap items-center p-1 bg-[#EFEAE0] rounded-xl border border-[#E2DBD0] gap-1"
              role="tablist"
              aria-label="Family table activities"
            >
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'dreidel'}
                onClick={() => setTab('dreidel')}
                className={`inline-flex items-center gap-1.5 px-3.5 min-h-[40px] py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  tab === 'dreidel'
                    ? 'bg-[#1D3B6E] text-[#F9F6F0]'
                    : 'text-[#44403C] hover:text-[#1C1917]'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Dreidel &amp; Gelt</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'story'}
                onClick={() => setTab('story')}
                className={`inline-flex items-center gap-1.5 px-3.5 min-h-[40px] py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  tab === 'story'
                    ? 'bg-[#1D3B6E] text-[#F9F6F0]'
                    : 'text-[#44403C] hover:text-[#1C1917]'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Chanukah Story</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'trivia'}
                onClick={() => setTab('trivia')}
                className={`inline-flex items-center gap-1.5 px-3.5 min-h-[40px] py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  tab === 'trivia'
                    ? 'bg-[#1D3B6E] text-[#F9F6F0]'
                    : 'text-[#44403C] hover:text-[#1C1917]'
                }`}
              >
                <Trophy className="w-3.5 h-3.5" />
                <span>Family Trivia</span>
              </button>
            </div>

            <ShareModuleButton
              target={{ chapter: 'family', sub: tab, anchor: 'family-table' }}
              title={tabTitle}
            />
          </div>
        </div>

        {tab === 'dreidel' && <DreidelGame />}
        {tab === 'story' && <ChanukahStoryTrivia key="story" initialView="story" />}
        {tab === 'trivia' && <ChanukahStoryTrivia key="trivia" initialView="trivia" />}
      </div>
    </section>
  );
}
