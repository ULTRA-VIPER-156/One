'use client';
import { useState, useRef, useEffect } from 'react';
import './AgentRelay.css';
const segments = [0.36, 0.22, 0.11, 0.04];
const team = [
  { id: 'scout', name: 'Scout', task: 'Research', color: '#46bfa6' },
  { id: 'studio', name: 'Studio', task: 'Design', color: '#a689ff' },
  { id: 'forge', name: 'Forge', task: 'Engineering', color: '#fc995c' }
];
function Mark({ index }) {
  const icon = index % 3;

  return (
    <svg
      viewBox={icon === 2 ? "0 0 36 36" : "0 0 24 24"}
      fill="none"
      width="22"
      height="22"
      aria-hidden="true"
    >
      {icon === 0 ? (
        <path
          d="M13 18L8 6L3 18M11 14H5M21 18V15M21 15V12M21 15C21 16.6569 19.6569 18 18 18C16.3431 18 15 16.6569 15 15C15 13.3431 16.3431 12 18 12C19.6569 12 21 13.3431 21 15Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : icon === 1 ? (
        <>
          <path
            d="M2 8V6C2 3.79086 3.79086 2 6 2C8.20914 2 10 3.79086 10 6V18C10 20.2091 8.20914 22 6 22C3.79086 22 2 20.2091 2 18V12"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />

          <path
            d="M10 8.24268L13.3137 4.92902C14.8758 3.36692 17.4084 3.36692 18.9705 4.92902C20.5326 6.49112 20.5326 9.02378 18.9705 10.5859L9.3064 20.25"
            stroke="currentColor"
            strokeWidth="1.5"
          />

          <path
            d="M18 22V21.25V22ZM18 14V14.75V14ZM22 18H21.25H22ZM13 22.75C13.4142 22.75 13.75 22.4142 13.75 22C13.75 21.5858 13.4142 21.25 13 21.25V22.75ZM17 21.25C16.5858 21.25 16.25 21.5858 16.25 22C16.25 22.4142 16.5858 22.75 17 22.75V21.25ZM15.5 14.75L18 14.75V13.25L15.5 13.25V14.75ZM21.25 18C21.25 19.7949 19.7949 21.25 18 21.25V22.75C20.6234 22.75 22.75 20.6234 22.75 18H21.25ZM22.75 18C22.75 15.3766 20.6234 13.25 18 13.25V14.75C19.7949 14.75 21.25 16.2051 21.25 18H22.75ZM13 21.25L6 21.25L6 22.75L13 22.75V21.25ZM18 21.25H17V22.75H18V21.25Z"
            fill="currentColor"
          />

          <path
            d="M7 18C7 18.5523 6.55228 19 6 19C5.44772 19 5 18.5523 5 18C5 17.4477 5.44772 17 6 17C6.55228 17 7 17.4477 7 18Z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </>
      ) : (
        <g fill="currentColor">
          <path d="M10.16,31.71a4.4,4.4,0,0,1-4.64-1A4.34,4.34,0,0,1,4.23,27.6a4.41,4.41,0,0,1,.18-1.2,11.61,11.61,0,0,1-1-2.56,6.4,6.4,0,0,0,9.33,8.63A11.55,11.55,0,0,1,10.16,31.71Z" />

          <path d="M18.41,27.68a7.61,7.61,0,0,1-9.08-1.26,7.58,7.58,0,0,1-1.27-9.06,14.26,14.26,0,0,1-.37-2.85,9.58,9.58,0,0,0,.22,13.33,9.63,9.63,0,0,0,13.35.22A14.46,14.46,0,0,1,18.41,27.68Z" />

          <path d="M21.66,26.21a12.1,12.1,0,1,1,8.57-3.54h0A12.11,12.11,0,0,1,21.66,26.21ZM21.66,4A10.11,10.11,0,0,0,11.54,14.11a10,10,0,0,0,3,7.14,10.12,10.12,0,0,0,14.31,0A10.11,10.11,0,0,0,21.66,4Zm7.86,18h0Z" />
        </g>
      )}
    </svg>
  );
}
export default function AgentRelay({
  agents = team,
  value,
  defaultValue,
  onChange,
  label = 'Settings',
  width = 356,
  spacing = 12,
  duration = 720,
  showTasks = true,
  colored = true,
  disabled = false,
  className = ''
}) {
  const [local, setLocal] = useState(defaultValue ?? agents.find(a => !a.disabled)?.id);
  const available = agents.filter(a => !a.disabled);
  const selected = agents.find(a => a.id === (value ?? local)) ?? available[0];
  const refs = useRef([]);
  const pulse = useRef(null);
  const hub = useRef(null);
  const target = useRef(null);
  const speed = useRef(duration);
  useEffect(() => {
    speed.current = duration;
  }, [duration]);
  useEffect(() => {
    if (
      !pulse.current ||
      !hub.current ||
      !target.current ||
      !speed.current ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return;
    const ms = Math.max(100, speed.current);
    const trail = Array.from(pulse.current.children).map((path, i) => {
      const len = segments[i];
      return path.animate(
        [
          { strokeDashoffset: String(0.08 + len), opacity: 0 },
          { strokeDashoffset: String(len - 0.31), opacity: 1, offset: 0.26 },
          { strokeDashoffset: String(len - 0.94), opacity: 1, offset: 0.72 },
          { strokeDashoffset: String(len - 1.42), opacity: 0 }
        ],
        { duration: ms, easing: 'cubic-bezier(.36,0,.26,1)' }
      );
    });
    const spin = hub.current.animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(90deg)' }], {
      duration: ms * 0.84,
      easing: 'cubic-bezier(.2,.82,.22,1)'
    });
    const arrival = target.current.animate(
      [
        { transform: 'scale(1)' },
        { transform: 'scale(0.9)', offset: 0.28 },
        { transform: 'scale(1.09)', offset: 0.58 },
        { transform: 'scale(1)' }
      ],
      { delay: ms * 0.5, duration: ms * 0.63 }
    );
    return () => [...trail, spin, arrival].forEach(a => a.cancel());
  }, [selected?.id]);
  if (!agents.length) return null;
  const choose = agent => {
    if (disabled || agent.disabled || selected?.id === agent.id) return;
    if (value === undefined) setLocal(agent.id);
    onChange?.(agent.id);
  };
  const gap = Math.max(0, spacing);
  const height = showTasks ? 56 : 46;
  const step = height + gap;
  const total = agents.length * step - gap;
  const wire = i => {
    const y = i * step + height / 2;
    return `M0 ${total / 2} C68 ${total / 2} 52 ${y} 120 ${y}`;
  };
  const d = selected ? wire(agents.indexOf(selected)) : '';
  const styleFor = a => ({ '--ar-tint': colored && a?.color ? a.color : 'var(--ar-fg)' });
  return (
    <div
      className={`agent-relay ${className}`}
      style={{ width, gap: 0, ...styleFor(selected) }}
      role="radiogroup"
      aria-label="Assign to agent"
      aria-disabled={disabled}
    >
      <div className="agent-relay__source">
        <svg
        viewBox="0 0 1024 1024"
        width="38"
        height="38"
        fill="currentColor"
        ref={hub}
        aria-hidden="true"
        >
        <path d="M660.91 845.25a25 25 0 1 1 0-50 27.55 27.55 0 0 0 23.8-13.74L825.9 537a46.58 46.58 0 0 0 0-46.42L690.17 255.46A46.52 46.52 0 0 0 650 232.25H378.52a46.52 46.52 0 0 0-40.19 23.21L202.6 490.54a46.58 46.58 0 0 0 0 46.42L338.33 772a46.52 46.52 0 0 0 40.19 23.21H536a25 25 0 0 1 0 50H378.52A96.66 96.66 0 0 1 295 797L159.3 562a96.68 96.68 0 0 1 0-96.42L295 230.46a96.66 96.66 0 0 1 83.49-48.21H650a96.66 96.66 0 0 1 83.49 48.21L869.2 465.54a96.68 96.68 0 0 1 0 96.42L728 806.51a77.69 77.69 0 0 1-67.09 38.74zM514.25 645.75a132 132 0 1 1 132-132 132.14 132.14 0 0 1-132 132z m0-214a82 82 0 1 0 82 82 82.1 82.1 0 0 0-82-82z" />
        </svg>
        {label && <span className="agent-relay__label">{label}</span>}
      </div>
      <svg
        className="agent-relay__wires"
        viewBox={`0 0 120 ${total}`}
        style={{ height: total }}
        preserveAspectRatio="none"
        aria-hidden="true"
        fill="none"
      >
        {agents.map((a, i) => (
          <path
            key={a.id}
            d={wire(i)}
            stroke="currentColor"
            opacity=".14"
            strokeWidth="1.4"
            vectorEffect="non-scaling-stroke"
          />
        ))}
        {selected && (
          <g stroke="var(--ar-tint)" strokeWidth="1.6" strokeLinecap="round">
            <path d={d} opacity=".82" vectorEffect="non-scaling-stroke" />
            <g ref={pulse}>
              {segments.map((len, i) => (
                <path
                  key={len}
                  d={d}
                  pathLength="1"
                  stroke={i === 3 ? 'white' : undefined}
                  strokeOpacity={i === 3 ? 0.9 : 0.34 + i * 0.25}
                  strokeWidth={4 - i * 0.62}
                  strokeDasharray={`${len} 2`}
                  strokeDashoffset=".45"
                  opacity="0"
                  vectorEffect="non-scaling-stroke"
                />
              ))}
            </g>
          </g>
        )}
      </svg>
      <div className="agent-relay__list" style={{ gap }}>
        {agents.map((a, i) => {
          const active = selected?.id === a.id;
          return (
            <button
              type="button"
              ref={node => {
                refs.current[i] = node;
              }}
              key={a.id}
              role="radio"
              aria-checked={active}
              tabIndex={active || (selected?.disabled && available[0] === a) ? 0 : -1}
              disabled={disabled || a.disabled}
              className="agent-relay__option"
              style={{ ...styleFor(a), height }}
              onClick={() => choose(a)}
              onKeyDown={e => {
                const keys = ['ArrowDown', 'ArrowRight', 'ArrowUp', 'ArrowLeft', 'Home', 'End'];
                if (!keys.includes(e.key)) return;
                e.preventDefault();
                const delta = keys.indexOf(e.key) < 2 ? 1 : -1;
                const next =
                  e.key === 'Home'
                    ? available[0]
                    : e.key === 'End'
                      ? available[available.length - 1]
                      : available[(available.indexOf(a) + delta + available.length) % available.length];
                if (!next) return;
                refs.current[agents.indexOf(next)]?.focus();
                choose(next);
              }}
            >
              <span className="agent-relay__mark" ref={active ? target : undefined} aria-hidden="true">
                {a.icon ?? <Mark index={i} />}
              </span>
              <span className="agent-relay__text">
                {a.name}
                {showTasks && a.task && <span className="agent-relay__task">{a.task}</span>}
              </span>
              <span className="agent-relay__indicator" aria-hidden="true" />
            </button>
          );
        })}
      </div>
    </div>
  );
}
