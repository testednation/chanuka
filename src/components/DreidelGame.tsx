import { useMemo, useState } from 'react';
import { Coins, HeartHandshake, Plus, RotateCcw, Sparkles, Trash2, Users } from 'lucide-react';

type DreidelRegion = 'diaspora' | 'israel';
type DreidelFaceKey = 'nun' | 'gimmel' | 'hei' | 'shin' | 'peh';

interface DreidelFace {
  key: DreidelFaceKey;
  hebrew: string;
  name: string;
  acronymWord: string;
  ruleTitle: string;
  ruleDesc: string;
}

interface Player {
  id: string;
  name: string;
  gelt: number;
  tzedakah: number;
}

const FACES_BY_REGION: Record<DreidelRegion, DreidelFace[]> = {
  diaspora: [
    {
      key: 'nun',
      hebrew: 'נ',
      name: 'Nun',
      acronymWord: 'Nes (Miracle)',
      ruleTitle: 'Nothing Happens',
      ruleDesc: 'No coins taken or added — pass the dreidel to the next player.',
    },
    {
      key: 'gimmel',
      hebrew: 'ג',
      name: 'Gimmel',
      acronymWord: 'Gadol (Great)',
      ruleTitle: 'Take the Whole Pot!',
      ruleDesc: 'You win every coin in the center pot, then everyone puts 1 coin back in.',
    },
    {
      key: 'hei',
      hebrew: 'ה',
      name: 'Hei',
      acronymWord: 'Hayah (Happened)',
      ruleTitle: 'Take Half the Pot',
      ruleDesc: 'Collect half the coins in the center pot (rounded up if odd).',
    },
    {
      key: 'shin',
      hebrew: 'ש',
      name: 'Shin',
      acronymWord: 'Sham (There)',
      ruleTitle: 'Put One In',
      ruleDesc: 'Add 1 gelt coin from your stack into the center pot.',
    },
  ],
  israel: [
    {
      key: 'nun',
      hebrew: 'נ',
      name: 'Nun',
      acronymWord: 'Nes (Miracle)',
      ruleTitle: 'Nothing Happens',
      ruleDesc: 'No coins taken or added — pass the dreidel to the next player.',
    },
    {
      key: 'gimmel',
      hebrew: 'ג',
      name: 'Gimmel',
      acronymWord: 'Gadol (Great)',
      ruleTitle: 'Take the Whole Pot!',
      ruleDesc: 'You win every coin in the center pot, then everyone puts 1 coin back in.',
    },
    {
      key: 'hei',
      hebrew: 'ה',
      name: 'Hei',
      acronymWord: 'Hayah (Happened)',
      ruleTitle: 'Take Half the Pot',
      ruleDesc: 'Collect half the coins in the center pot (rounded up if odd).',
    },
    {
      key: 'peh',
      hebrew: 'פ',
      name: 'Peh',
      acronymWord: 'Poh (Here)',
      ruleTitle: 'Put One In',
      ruleDesc: 'Add 1 gelt coin from your stack into the center pot.',
    },
  ],
};

const DEFAULT_PLAYERS: Player[] = [
  { id: 'p1', name: 'Player 1', gelt: 10, tzedakah: 0 },
  { id: 'p2', name: 'Player 2', gelt: 10, tzedakah: 0 },
  { id: 'p3', name: 'Player 3', gelt: 10, tzedakah: 0 },
];

export function DreidelGame() {
  const [region, setRegion] = useState<DreidelRegion>('diaspora');
  const [players, setPlayers] = useState<Player[]>(DEFAULT_PLAYERS);
  const [pot, setPot] = useState<number>(3);
  const [turnIdx, setTurnIdx] = useState<number>(0);
  const [isSpinning, setIsSpinning] = useState<boolean>(false);
  const [spinDeg, setSpinDeg] = useState<number>(0);
  const [currentFace, setCurrentFace] = useState<DreidelFace>(FACES_BY_REGION.diaspora[1]);
  const [lastEvent, setLastEvent] = useState<string>('Everyone placed 1 coin into the pot. Ready to spin!');
  const [tzedakahPercent, setTzedakahPercent] = useState<number>(10);
  const [newPlayerName, setNewPlayerName] = useState<string>('');

  const faces = FACES_BY_REGION[region];
  const activePlayer = players[turnIdx % players.length] ?? players[0];

  const totalTzedakahGiven = useMemo(
    () => players.reduce((acc, p) => acc + p.tzedakah, 0),
    [players]
  );

  const handleRegionChange = (next: DreidelRegion) => {
    setRegion(next);
    const nextFaces = FACES_BY_REGION[next];
    if (currentFace.key === 'shin' || currentFace.key === 'peh') {
      setCurrentFace(nextFaces[3]);
    }
  };

  const handleSpin = () => {
    if (isSpinning || players.length === 0) return;

    // Ensure pot has at least 1 coin before spinning
    let workingPot = pot;
    let workingPlayers = players.map((p) => ({ ...p }));
    if (workingPot === 0) {
      workingPlayers = workingPlayers.map((p) => {
        if (p.gelt > 0) {
          workingPot += 1;
          return { ...p, gelt: p.gelt - 1 };
        }
        return p;
      });
    }

    const landed = faces[Math.floor(Math.random() * faces.length)];
    setIsSpinning(true);
    setSpinDeg((prev) => prev + 1080 + Math.floor(Math.random() * 360));

    window.setTimeout(() => {
      const idx = turnIdx % workingPlayers.length;
      const spinner = { ...workingPlayers[idx] };
      let summary = '';

      if (landed.key === 'nun') {
        summary = `${spinner.name} spun Nun (נ) — nothing changes.`;
      } else if (landed.key === 'gimmel') {
        const won = workingPot;
        spinner.gelt += won;
        workingPlayers[idx] = spinner;
        workingPot = 0;
        // Ante 1 coin each for the next round
        workingPlayers = workingPlayers.map((p) => {
          if (p.gelt > 0) {
            workingPot += 1;
            return { ...p, gelt: p.gelt - 1 };
          }
          return p;
        });
        summary = `${spinner.name} spun Gimmel (ג) and won the entire pot of ${won} gelt! Everyone anted 1 coin.`;
      } else if (landed.key === 'hei') {
        const half = Math.ceil(workingPot / 2);
        spinner.gelt += half;
        workingPot -= half;
        workingPlayers[idx] = spinner;
        summary = `${spinner.name} spun Hei (ה) and collected ${half} gelt (half the pot).`;
      } else {
        if (spinner.gelt > 0) {
          spinner.gelt -= 1;
          workingPot += 1;
          workingPlayers[idx] = spinner;
          summary = `${spinner.name} spun ${landed.name} (${landed.hebrew}) and placed 1 gelt into the pot.`;
        } else {
          summary = `${spinner.name} spun ${landed.name} (${landed.hebrew}) with 0 gelt left — turn passes.`;
        }
      }

      setCurrentFace(landed);
      setPlayers(workingPlayers);
      setPot(workingPot);
      setLastEvent(summary);
      setTurnIdx((prev) => (prev + 1) % workingPlayers.length);
      setIsSpinning(false);
    }, 850);
  };

  const handleGiveTzedakah = (playerId: string) => {
    setPlayers((prev) =>
      prev.map((p) => {
        if (p.id !== playerId || p.gelt <= 0) return p;
        const share = Math.max(1, Math.ceil((p.gelt * tzedakahPercent) / 100));
        const actual = Math.min(p.gelt, share);
        setLastEvent(`${p.name} set aside ${actual} gelt (${tzedakahPercent}% Ma’aser) for Tzedakah!`);
        return {
          ...p,
          gelt: p.gelt - actual,
          tzedakah: p.tzedakah + actual,
        };
      })
    );
  };

  const handleAddPlayer = () => {
    if (players.length >= 6) return;
    const trimmed = newPlayerName.trim() || `Player ${players.length + 1}`;
    setPlayers((prev) => [
      ...prev,
      { id: `p-${Date.now()}`, name: trimmed, gelt: 10, tzedakah: 0 },
    ]);
    setNewPlayerName('');
  };

  const handleRemovePlayer = (id: string) => {
    if (players.length <= 2) return;
    setPlayers((prev) => prev.filter((p) => p.id !== id));
    setTurnIdx(0);
  };

  const handleResetGame = () => {
    setPlayers((prev) => prev.map((p) => ({ ...p, gelt: 10, tzedakah: 0 })));
    setPot(players.length);
    setTurnIdx(0);
    setLastEvent('Fresh game! Each player starts with 10 gelt and 1 coin in the pot.');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
      {/* Left Stage: Animated Dreidel Spinner (6 cols) */}
      <div className="lg:col-span-6 bg-[#111D36] text-[#FBF8F1] rounded-2xl border border-[#24395F] overflow-hidden">
        <div className="px-5 py-4 border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-medium tracking-widest uppercase text-[#F5C451]">
              {region === 'diaspora' ? 'נ · ג · ה · ש — NES GADOL HAYAH SHAM' : 'נ · ג · ה · פ — NES GADOL HAYAH POH'}
            </p>
            <h3 className="font-serif text-lg font-medium text-white mt-0.5">
              {activePlayer.name}’s Turn
            </h3>
          </div>

          <div className="inline-flex p-0.5 bg-white/10 rounded-lg text-xs">
            <button
              type="button"
              onClick={() => handleRegionChange('diaspora')}
              className={`px-2.5 py-1 rounded-md font-medium cursor-pointer transition-colors ${
                region === 'diaspora' ? 'bg-[#D98218] text-[#111827]' : 'text-[#CBD5E1] hover:text-white'
              }`}
            >
              Diaspora (ש)
            </button>
            <button
              type="button"
              onClick={() => handleRegionChange('israel')}
              className={`px-2.5 py-1 rounded-md font-medium cursor-pointer transition-colors ${
                region === 'israel' ? 'bg-[#D98218] text-[#111827]' : 'text-[#CBD5E1] hover:text-white'
              }`}
            >
              Israel (פ)
            </button>
          </div>
        </div>

        {/* Center Dreidel Canvas */}
        <div className="px-6 py-8 flex flex-col items-center text-center space-y-5">
          {/* Pot Counter */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-sm">
            <Coins className="w-4 h-4 text-[#F5C451]" />
            <span className="text-[#CBD5E1]">Center Pot:</span>
            <strong className="font-mono tabular-nums text-[#FDE68A]">{pot} gelt</strong>
          </div>

          {/* Animated SVG Dreidel */}
          <button
            type="button"
            onClick={handleSpin}
            disabled={isSpinning}
            aria-label="Spin the Dreidel"
            className="group relative w-44 h-44 flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FDE68A] rounded-full"
          >
            <svg
              viewBox="0 0 180 180"
              className="w-40 h-40 transition-transform duration-[850ms] ease-out drop-shadow-xl"
              style={{ transform: `rotate(${spinDeg}deg)` }}
            >
              <defs>
                <linearGradient id="dreidelWood" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#F5C451" />
                  <stop offset="50%" stopColor="#C88A22" />
                  <stop offset="100%" stopColor="#8A5710" />
                </linearGradient>
              </defs>
              {/* Handle */}
              <rect x="81" y="14" width="18" height="32" rx="6" fill="url(#dreidelWood)" />
              {/* Top collar */}
              <rect x="46" y="42" width="88" height="12" rx="4" fill="#E6B655" />
              {/* Main Cube Body */}
              <rect
                x="44"
                y="52"
                width="92"
                height="78"
                rx="10"
                fill="#1D3B6E"
                stroke="#F5C451"
                strokeWidth="4"
              />
              {/* Bottom Tip */}
              <polygon points="48,130 132,130 90,168" fill="url(#dreidelWood)" />
              {/* Hebrew Letter */}
              <text
                x="90"
                y="108"
                textAnchor="middle"
                fontSize="54"
                fontWeight="700"
                fill="#FEF08A"
                fontFamily="Frank Ruhl Libre, Georgia, serif"
              >
                {isSpinning ? '✦' : currentFace.hebrew}
              </text>
            </svg>
          </button>

          {/* Landed Face Result */}
          <div className="space-y-1 max-w-md min-h-[76px]">
            <p className="font-serif text-xl font-semibold text-[#FDE68A]">
              {isSpinning
                ? 'Spinning…'
                : `${currentFace.name} (${currentFace.hebrew}) — ${currentFace.ruleTitle}`}
            </p>
            <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
              {isSpinning ? 'Wait for the dreidel to settle…' : lastEvent}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={handleSpin}
              disabled={isSpinning}
              className="inline-flex items-center gap-2 px-6 min-h-[46px] py-2.5 text-sm font-semibold rounded-xl bg-[#D98218] text-[#111827] hover:bg-[#E89B2D] active:scale-[0.98] transition-all cursor-pointer disabled:opacity-60"
            >
              <Sparkles className="w-4 h-4" />
              <span>{isSpinning ? 'Spinning…' : `Spin for ${activePlayer.name}`}</span>
            </button>

            <button
              type="button"
              onClick={handleResetGame}
              className="inline-flex items-center gap-1.5 px-3.5 min-h-[46px] py-2 text-xs font-medium rounded-xl bg-white/10 text-[#CBD5E1] hover:bg-white/15 hover:text-white transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Game</span>
            </button>
          </div>
        </div>

        {/* 4-Letter Quick Reference */}
        <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-white/10 bg-[#0B1426] divide-y sm:divide-y-0 sm:divide-x divide-white/10">
          {faces.map((f) => (
            <div key={f.key} className="p-3 text-center">
              <span className="font-hebrew text-xl text-[#F5C451] font-semibold block">
                {f.hebrew}
              </span>
              <span className="text-xs font-semibold text-white block">{f.name}</span>
              <span className="text-[11px] text-[#94A3B8] block">{f.acronymWord}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Right Column: Players, Gelt Scores & Kids' Tzedakah Split (6 cols) */}
      <div className="lg:col-span-6 space-y-5">
        {/* Players Roster */}
        <div className="bg-white rounded-2xl border border-[#E2DBD0] overflow-hidden">
          <div className="px-5 py-4 bg-[#F9F6F0]/75 border-b border-[#E2DBD0] flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-[#1D3B6E]" />
              <h4 className="font-serif text-base font-medium text-[#1C1917]">
                Family Players &amp; Gelt
              </h4>
            </div>
            <span className="text-xs text-[#57534E] tabular-nums">{players.length} / 6 players</span>
          </div>

          <div className="divide-y divide-[#EFEAE0]">
            {players.map((p, idx) => {
              const isTurn = idx === turnIdx % players.length;
              return (
                <div
                  key={p.id}
                  className={`px-4 sm:px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 ${
                    isTurn ? 'bg-[#F9F6F0]' : 'bg-white'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                        isTurn ? 'bg-[#D98218]' : 'bg-[#D6CEBE]'
                      }`}
                    />
                    <input
                      type="text"
                      value={p.name}
                      aria-label={`Player ${idx + 1} name`}
                      onChange={(e) =>
                        setPlayers((prev) =>
                          prev.map((item) =>
                            item.id === p.id ? { ...item, name: e.target.value } : item
                          )
                        )
                      }
                      className="text-sm font-medium text-[#1C1917] bg-transparent border-b border-transparent hover:border-[#D6CEBE] focus:border-[#1D3B6E] focus:outline-none w-28 sm:w-36"
                    />
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-sm font-mono font-semibold text-[#1D3B6E] tabular-nums">
                      {p.gelt} gelt
                    </span>
                    <button
                      type="button"
                      onClick={() => handleGiveTzedakah(p.id)}
                      disabled={p.gelt <= 0}
                      className="px-2.5 py-1 text-[11px] font-medium rounded-md border border-[#D6CEBE] bg-[#F9F6F0] text-[#9A5A0E] hover:border-[#B86F14] disabled:opacity-40 cursor-pointer whitespace-nowrap"
                    >
                      Give {tzedakahPercent}%
                    </button>
                    {players.length > 2 && (
                      <button
                        type="button"
                        onClick={() => handleRemovePlayer(p.id)}
                        aria-label={`Remove ${p.name}`}
                        className="p-1 text-[#A8A29E] hover:text-[#1C1917] cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {players.length < 6 && (
            <div className="px-4 sm:px-5 py-3 bg-[#F9F6F0]/60 border-t border-[#E2DBD0] flex items-center gap-2">
              <input
                type="text"
                value={newPlayerName}
                onChange={(e) => setNewPlayerName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleAddPlayer();
                }}
                placeholder="Add player name…"
                className="flex-1 px-3 py-1.5 text-xs bg-white border border-[#D6CEBE] rounded-lg text-[#1C1917] focus:outline-none focus:border-[#1D3B6E]"
              />
              <button
                type="button"
                onClick={handleAddPlayer}
                className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-lg bg-[#1D3B6E] text-[#F9F6F0] hover:bg-[#13284D] cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Add
              </button>
            </div>
          )}
        </div>

        {/* Kids' Tzedakah (Ma'aser) Gelt Box */}
        <div className="bg-white rounded-2xl border border-[#E2DBD0] p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <HeartHandshake className="w-4 h-4 text-[#B86F14]" />
              <h4 className="font-serif text-base font-medium text-[#1C1917]">
                Chanukah Gelt Tzedakah Box
              </h4>
            </div>
            <span className="font-mono text-sm font-semibold text-[#B86F14] tabular-nums">
              {totalTzedakahGiven} coins given
            </span>
          </div>
          <p className="text-xs text-[#57534E] leading-relaxed">
            In Chabad custom, Chanukah gelt teaches children the joy of giving charity (Tzedakah). Choose a Ma’aser share and tap “Give” beside any player to move coins into the Tzedakah box.
          </p>
          <div className="flex items-center gap-2 pt-1">
            <span className="text-xs text-[#57534E]">Charity share:</span>
            {[10, 20, 25].map((pct) => (
              <button
                key={pct}
                type="button"
                onClick={() => setTzedakahPercent(pct)}
                className={`px-2.5 py-1 text-xs font-medium rounded-md border cursor-pointer tabular-nums ${
                  tzedakahPercent === pct
                    ? 'bg-[#1D3B6E] text-[#F9F6F0] border-[#1D3B6E]'
                    : 'bg-[#F9F6F0] text-[#44403C] border-[#E2DBD0]'
                }`}
              >
                {pct}%
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
