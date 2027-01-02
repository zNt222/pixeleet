"use client";

import { useEffect, useState } from "react";
import { useLang } from "@/lib/i18n";
import { localeOf, type Lang } from "@/lib/lang";
import { scoresUrl } from "@/lib/site";

/** The games that send their scores, by slug, and their name in the service. */
const boards: Record<string, string> = { scorie: "scorie", "rising-of-the-qg": "rising" };

/** When a game started its scores again, by its name in the service: older scores stay out. RISING did it with version 0.6. */
const since: Record<string, number> = { rising: 1798858539131 };

const words: Record<Lang, { title: string; wait: string; none: string; failed: string }> = {
  en: { title: "Leaderboard", wait: "Loading…", none: "No scores yet. First place is free.", failed: "The leaderboard is not answering. Try again later." },
  it: { title: "Classifica", wait: "Carico…", none: "Ancora nessun punteggio. Il primo posto è libero.", failed: "La classifica non risponde. Riprova più tardi." },
  es: { title: "Clasificación", wait: "Cargando…", none: "Aún no hay puntuaciones. El primer puesto está libre.", failed: "La clasificación no responde. Inténtalo más tarde." },
  zh: { title: "排行榜", wait: "加载中…", none: "还没有分数，第一名虚位以待。", failed: "排行榜没有响应，请稍后再试。" },
  ja: { title: "ランキング", wait: "読み込み中…", none: "まだスコアがありません。1位は空いています。", failed: "ランキングに接続できません。後でもう一度お試しください。" },
  ru: { title: "Таблица лидеров", wait: "Загрузка…", none: "Пока нет результатов. Первое место свободно.", failed: "Таблица не отвечает. Попробуйте позже." },
};

type Row = { name: string; score: number; at: number };

/** The ten best scores of a game. It shows nothing for games without a leaderboard. */
export function Leaderboard({ slug, plain }: { slug: string; plain?: boolean }) {
  return boards[slug] ? <Board key={slug} game={boards[slug]} plain={plain} /> : null;
}

function Board({ game, plain }: { game: string; plain?: boolean }) {
  const lang = useLang();
  const text = words[lang];
  const [rows, setRows] = useState<Row[] | "failed" | null>(null);

  useEffect(() => {
    const stop = new AbortController();
    const load = () =>
      fetch(`${scoresUrl}/api/top?game=${game}`, { signal: stop.signal })
        .then((answer) => (answer.ok ? answer.json() : Promise.reject(new Error())))
        .then(({ top }: { top: Row[] }) => setRows(top.filter((row) => row.at >= (since[game] ?? 0)).slice(0, 10)))
        .catch(() => !stop.signal.aborted && setRows((old) => (Array.isArray(old) ? old : "failed")));
    load();
    // Closing the game goes back in the history: a good moment to look again.
    addEventListener("popstate", load);
    return () => {
      stop.abort();
      removeEventListener("popstate", load);
    };
  }, [game]);

  const note = rows === null ? text.wait : rows === "failed" ? text.failed : rows.length ? "" : text.none;
  const list = Array.isArray(rows) ? rows : [];
  const format = new Intl.NumberFormat(localeOf(lang));
  return (
    <section className={plain ? "plain-scores" : "mt-6"}>
      <h3 className={plain ? undefined : "display [--size:2rem]"}>{text.title}</h3>
      {note && <p className={plain ? undefined : "mt-1 leading-snug"}>{note}</p>}
      {list.length > 0 && (
        <ol className={plain ? undefined : "mt-2 border-t border-line"}>
          {list.map((row, index) => (
            <li key={row.name} className={plain ? undefined : "flex gap-3 border-b border-line py-1.5 leading-tight"}>
              <span className={plain ? undefined : "w-6 shrink-0"}>{index + 1}</span>
              <span className={plain ? undefined : "min-w-0 flex-1 truncate font-semibold"}>{row.name}</span>
              <b>{format.format(row.score)}</b>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
