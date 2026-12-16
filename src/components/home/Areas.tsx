"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import type { Area } from "@/content/home";
import s from "./home.module.css";

const PHONE_AREA = 1;

const AreaContext = createContext<{ active: number; select: (i: number) => void }>({ active: 0, select: () => {} });

/** Holds the selected area. The wall colour of the hero and the contact section follows it. */
export function AreaRoot({ children }: { children: ReactNode }) {
  const [active, select] = useState(0);
  return (
    <AreaContext value={{ active, select }}>
      <div className={s.page} data-area={active}>{children}</div>
    </AreaContext>
  );
}

export function AreaPicker({ areas, label }: { areas: Area[]; label: string }) {
  const { active, select } = useContext(AreaContext);
  return (
    <div role="group" aria-label={label} className={s.picker}>
      {areas.map((area, i) => (
        <button key={area.name} type="button" aria-pressed={i === active} onClick={() => select(i)}>
          <span className={s.areaName}>{area.name}</span>
          <span className={s.areaText}>{area.text}</span>
        </button>
      ))}
    </div>
  );
}

export function AreaStage({ areas, note, screens, phone }: { areas: Area[]; note: string; screens: ReactNode[]; phone: ReactNode }) {
  const { active } = useContext(AreaContext);
  return (
    <div className={s.stage} data-nosnippet="">
      <p className={s.sampleNote}>{note}</p>
      <div role="img" aria-label={areas[active].screen} className={s.monitor}>
        <div className={s.glass}>
          {screens.map((screen, i) => (
            <div key={areas[i].name} className={s.layer} data-on={i === active}>{screen}</div>
          ))}
        </div>
      </div>
      <span aria-hidden="true" className={s.footLeft} />
      <span aria-hidden="true" className={s.footRight} />
      <div aria-hidden="true" className={s.phone} data-on={active === PHONE_AREA}>
        <div className={s.phoneGlass}>{phone}</div>
      </div>
    </div>
  );
}
