import type { ReactNode } from "react";
import { screens, type Row, type Tone } from "@/content/screens";
import type { Language } from "@/lib/site";
import s from "./screens.module.css";

/* Sample interfaces shown on the monitor. They are decoration with fictional data: no links, no real buttons. */

const Tag = ({ tone, children }: { tone: Tone; children: ReactNode }) => (
  <span className={`${s.tag} ${s[tone]}`}>{children}</span>
);

const Button = ({ plain, children }: { plain?: boolean; children: ReactNode }) => (
  <span className={plain ? `${s.button} ${s.plain}` : s.button}>{children}</span>
);

function Menu({ title, items }: { title: string; items: string[] }) {
  return (
    <div className={s.menu}>
      <span className={s.menuTitle}>{title}</span>
      {items.map((item, i) => (
        <span key={item} className={i === 0 ? s.menuOn : s.menuItem}>{item}</span>
      ))}
    </div>
  );
}

function Head({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className={s.head}>
      <span className={s.title}>{title}</span>
      <span className={s.actions}>{children}</span>
    </div>
  );
}

function Table({ kind, head, rows }: { kind: string; head: string[]; rows: Row[] }) {
  return (
    <div className={kind}>
      <div className={s.thead}>{head.map((h) => <span key={h}>{h}</span>)}</div>
      {rows.map((row, i) => (
        <div key={i} className={s.row}>
          {row.map((cell, k) => (
            <span key={k}>{typeof cell === "string" ? cell : <Tag tone={cell.tone}>{cell.text}</Tag>}</span>
          ))}
        </div>
      ))}
    </div>
  );
}

export function RequestsScreen({ lang }: { lang: Language }) {
  const t = screens[lang].requests;
  return (
    <div className={s.screen}>
      <Menu title={t.menuTitle} items={t.menu} />
      <div className={s.main}>
        <Head title={t.title}><Button plain>{t.secondary}</Button><Button>{t.primary}</Button></Head>
        <Table kind={s.requests} head={t.head} rows={t.rows} />
        <div className={s.summary}>
          <span>{t.shown}</span>
          <span>{t.waiting[0]} <b>{t.waiting[1]}</b></span>
          <span>{t.approved[0]} <b>{t.approved[1]}</b></span>
        </div>
      </div>
    </div>
  );
}

export function VisitsScreen({ lang }: { lang: Language }) {
  const t = screens[lang].visits;
  return (
    <div className={s.screen}>
      <Menu title={t.menuTitle} items={t.menu} />
      <div className={s.main}>
        <Head title={t.title}><Button>{t.primary}</Button></Head>
        <Table kind={s.visits} head={t.head} rows={t.rows} />
        <div className={s.teams}>
          {t.teams.map(([name, done, all]) => (
            <div key={name}>
              <span className={s.team}><b>{name}</b><span>{done} / {all}</span></span>
              <span className={s.track}><span style={{ width: `${(done / all) * 100}%` }} /></span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function PhoneScreen({ lang }: { lang: Language }) {
  const t = screens[lang].phone;
  return (
    <div className={s.phone}>
      <span className={s.small}>{t.time}</span>
      <span className={s.place}>{t.place}</span>
      <span><Tag tone="info">{t.status}</Tag></span>
      <div className={s.fields}>
        {t.fields.map(([label, value]) => (
          <div key={label}><span className={s.small}>{label}</span><b>{value}</b></div>
        ))}
      </div>
      <div className={s.photos}>{t.photos.map((p) => <span key={p}>{p}</span>)}</div>
      <div className={s.sign}>
        <span className={s.small}>{t.signature}</span>
        <svg viewBox="0 0 160 40" aria-hidden="true">
          <path d="M6 28 C18 4 26 4 24 22 S38 34 44 16 S58 10 56 24 S74 32 84 18 S104 14 108 24 S130 26 152 14" />
        </svg>
        <span className={s.done}>{t.done}</span>
      </div>
    </div>
  );
}

const BOXES = [
  [10, 9],
  [10, 123],
  [600, 9],
  [600, 123],
] as const;

const SMALL_BOXES = [
  [1, 1],
  [1, 129],
  [171, 1],
  [171, 129],
] as const;

export function IntegrationScreen({ lang }: { lang: Language }) {
  const t = screens[lang].integration;
  return (
    <div className={s.screen}>
      <div className={s.main}>
        <Head title={t.title}><Button plain>{t.secondary}</Button><Button>{t.primary}</Button></Head>
        <svg viewBox="0 0 760 190" aria-hidden="true" className={s.flow}>
          <path d="M160 38 H262 Q280 38 280 56 V95 M160 152 H262 Q280 152 280 134 V95 M280 95 H302 M458 95 H480 M480 95 V56 Q480 38 498 38 H600 M480 95 V134 Q480 152 498 152 H600" />
          {t.systems.map(([name, detail], i) => (
            <g key={name} transform={`translate(${BOXES[i][0]} ${BOXES[i][1]})`}>
              <rect width="150" height="58" rx="7" className={s.box} />
              <text x="16" y="26" className={s.boxName}>{name}</text>
              <text x="16" y="45" className={s.boxText}>{detail}</text>
            </g>
          ))}
          <rect x="302" y="55" width="156" height="80" rx="8" className={s.hub} />
          <text x="380" y="90" textAnchor="middle" className={s.hubName}>{t.service[0]}</text>
          <text x="380" y="112" textAnchor="middle" className={s.hubText}>{t.service[1]}</text>
        </svg>
        <svg viewBox="0 0 300 176" aria-hidden="true" className={`${s.flow} ${s.flowSmall}`}>
          <path d="M65 47 V129 M235 47 V129" />
          {t.systems.map(([name], i) => (
            <g key={name} transform={`translate(${SMALL_BOXES[i][0]} ${SMALL_BOXES[i][1]})`}>
              <rect width="128" height="46" rx="7" className={s.box} />
              <text x="64" y="29" textAnchor="middle" className={s.boxName}>{name}</text>
            </g>
          ))}
          <rect x="1" y="64" width="298" height="48" rx="8" className={s.hub} />
          <text x="150" y="84" textAnchor="middle" className={s.hubName}>{t.service[0]}</text>
          <text x="150" y="102" textAnchor="middle" className={s.hubText}>{t.service[1]}</text>
        </svg>
        <Table kind={s.transfers} head={t.head} rows={t.rows} />
      </div>
    </div>
  );
}

export function InvoiceScreen({ lang }: { lang: Language }) {
  const t = screens[lang].invoice;
  return (
    <div className={s.screen}>
      <div className={s.desk}>
        <div className={s.paper}>
          <div className={s.paperHead}><b>{t.document}</b><mark>{t.number}</mark></div>
          <span className={s.lineOn} /><span className={s.line} /><span className={s.lineShort} />
          <div className={s.items}>
            {t.lines.map(([name, sum]) => <div key={name}><span>{name}</span><span>{sum}</span></div>)}
            <div><span>{t.tax[0]}</span><mark>{t.tax[1]}</mark></div>
          </div>
          <div className={s.total}><mark><b>{t.total[0]} {t.total[1]}</b></mark></div>
        </div>
      </div>
      <div className={s.read}>
        <Head title={t.title} />
        {t.fields.map(([label, value]) => <div key={label} className={s.pair}><span>{label}</span><b>{value}</b></div>)}
        <p className={s.note}>{t.note}</p>
        <span className={s.actions}><Button>{t.primary}</Button><Button plain>{t.secondary}</Button></span>
      </div>
    </div>
  );
}

export function ReportScreen({ lang }: { lang: Language }) {
  const t = screens[lang].report;
  return (
    <div className={s.screen}>
      <div className={s.main}>
        <Head title={t.title}><Button plain>{t.secondary}</Button></Head>
        <Table kind={s.findings} head={t.head} rows={t.rows} />
        <div className={s.roadmap}>
          <b>{t.roadmap}</b>
          <span className={s.months}>{t.months.map((m) => <span key={m}>{m}</span>)}</span>
          {t.bars.map(([label, left, width, text]) => (
            <div key={label} className={s.bar}>
              <span>{label}</span>
              <span className={s.lane}><span style={{ left: `${left}%`, width: `${width}%` }}>{text}</span></span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
