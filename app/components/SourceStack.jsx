'use client';
import { useState, useId, useRef, useEffect } from 'react';
import { motion, useReducedMotion, AnimatePresence } from 'motion/react';
import { CaretDown, CaretLeft, CaretRight, ArrowUpRight } from '@phosphor-icons/react';
import './SourceStack.css';

const examples = [
  {
    publisher: 'React',
    title: 'Synchronizing with Effects',
    href: 'https://react.dev/learn/synchronizing-with-effects',
    excerpt: 'Connect a component to an external system and clean up when its dependencies change.',
    color: '#193747'
  }
];

export default function SourceStack({
  sources = examples,
  defaultOpen = false,
  defaultIndex = 0,
  onOpenChange,
  onSourceChange,
  label = 'Sources',
  showExcerpt = true,
  newTab = true,
  iconSize = 30,
  overlap = 9,
  width = 332,
  radius = 22,
  duration = 340,
  surfaceColor = 'light-dark(#f5f5f6, #19191b)',
  color = 'light-dark(#18181b, #fafafa)',
  className = '',
  style
} = {}) {
  const [expanded, setExpanded] = useState(defaultOpen);
  const [active, setActive] = useState(defaultIndex);
  const [direction, setDirection] = useState(1);
  const ref = useRef(null);
  const trigger = useRef(null);
  const id = useId();
  const count = sources.length;
  const index = Math.max(0, Math.min(active, count - 1));
  const selected = sources[index];
  const open = expanded && count > 0;
  const limit = Math.min(3, count);
  const first = Math.max(0, Math.min(index - 1, count - limit));
  const size = Math.max(22, Math.min(iconSize, 40));
  const step = size - Math.min(size * 0.6, Math.max(0, overlap));
  const reduce = useReducedMotion();
  const time = reduce ? 0 : Math.max(duration, 0) / 1000;
  const spring = time ? { type: 'spring', duration: time, bounce: 0 } : { duration: 0 };
  const fade = { duration: time * 0.55 };

  const toggle = next => {
    setExpanded(next);
    onOpenChange?.(next);
  };

  const select = (next, dir, focus = false) => {
    const target = (count + next) % count;
    if (target === index) return;
    setDirection(dir);
    setActive(target);
    onSourceChange?.(target, sources[target]);
    if (focus)
      requestAnimationFrame(() =>
        ref.current?.querySelector(`[data-source="${target}"]`)?.focus({ preventScroll: true })
      );
  };

  useEffect(() => {
    if (!open) return;
    const node = ref.current;
    if (!node) return;
    const outside = e => {
      if (!node.contains(e.target)) {
        setExpanded(false);
        onOpenChange?.(false);
      }
    };
    const doc = node.ownerDocument;
    doc.addEventListener('pointerdown', outside);
    return () => doc.removeEventListener('pointerdown', outside);
  }, [open, onOpenChange]);

  if (!selected) return null;

  const closedWidth = size + step * (limit - 1);
  const trimmedHref = selected.href.trim();
  const href = /^(?:https?:\/\/|mailto:|\/(?!\/)|#|\.\.?\/)/i.test(trimmedHref) ? trimmedHref : undefined;
  const openInNewTab = newTab && href && !href.startsWith('mailto:') && !href.startsWith('#');

  return (
    <div
      ref={ref}
      className={`source-stack ${className}`}
      onKeyDown={e => {
        if (e.key === 'Escape' && open) {
          e.preventDefault();
          toggle(false);
          trigger.current?.focus();
          return;
        }
        if (!open || !['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(e.key)) return;
        e.preventDefault();
        const dir = e.key === 'ArrowRight' || e.key === 'End' ? 1 : -1;
        select(
          e.key === 'Home' ? 0 : e.key === 'End' ? count - 1 : index + dir,
          dir,
          e.target.hasAttribute('data-source')
        );
      }}
      style={{
        '--ss-bg': surfaceColor,
        '--ss-ink': color,
        '--ss-size': `${size}px`,
        '--ss-radius': `${radius}px`,
        width,
        ...style
      }}
    >
      <motion.div
        className="source-stack__panel"
        initial={false}
        animate={{
          width: open ? 'calc(100% + 0px)' : `calc(0% + ${closedWidth + 138}px)`,
          borderRadius: open ? radius : Math.min(radius, (size + 20) / 2)
        }}
        transition={spring}
      >
        <div className="source-stack__bar">
          <button
            type="button"
            ref={trigger}
            className="source-stack__tap source-stack__toggle"
            aria-expanded={open}
            aria-controls={id}
            aria-label={open ? `Collapse ${label.toLowerCase()}` : `${count} ${label}`}
            onClick={() => toggle(!open)}
          >
            <motion.span
              className="source-stack__label"
              aria-hidden="true"
              style={{ paddingLeft: closedWidth + 12 }}
              initial={false}
              animate={{ opacity: open ? 0 : 1, x: open ? 10 : 0 }}
              transition={{ duration: time * 0.28, delay: open ? 0 : time * 0.32 }}
            >
              {count} {label}
            </motion.span>
            <motion.span
              className="source-stack__collapse"
              initial={false}
              animate={{ rotate: open ? 180 : 0 }}
              transition={spring}
            >
              <CaretDown size={16} weight="bold" aria-hidden="true" />
            </motion.span>
          </button>
          {sources.slice(first, first + limit).map((source, i) => {
            const n = first + i;
            const chosen = n === index;
            return (
              <motion.button
                type="button"
                key={source.href + n}
                className="source-stack__tap source-stack__mark"
                data-source={n}
                aria-label={source.publisher}
                aria-hidden={!open}
                disabled={!open}
                tabIndex={chosen && open ? 0 : -1}
                aria-pressed={chosen}
                style={{ zIndex: limit - i, pointerEvents: open ? 'auto' : 'none' }}
                initial={false}
                animate={{
                  x: i * (open ? size + 8 : step),
                  scale: open && !chosen ? 0.9 : 1,
                  opacity: open && !chosen ? 0.65 : 1
                }}
                whileHover={!reduce && open ? { scale: 1.04, opacity: 1 } : undefined}
                whileTap={reduce ? undefined : { scale: 0.92 }}
                transition={spring}
                onClick={() => select(n, Math.sign(n - index))}
              >
                <span
                  className="source-stack__icon"
                  style={{ background: source.color ?? '#52525b' }}
                  aria-hidden="true"
                >
                  {source.icon ?? source.publisher.slice(0, 1).toUpperCase()}
                </span>
                <motion.span
                  className="source-stack__active"
                  aria-hidden="true"
                  initial={false}
                  animate={{ scaleX: open && chosen ? 1 : 0 }}
                  transition={spring}
                />
              </motion.button>
            );
          })}
          <motion.div
            className="source-stack__navigation"
            aria-hidden={!open || count === 1}
            initial={false}
            inert={!open || count === 1}
            animate={{ opacity: open && count > 1 ? 1 : 0, x: open ? 0 : 10 }}
            transition={{ duration: time * 0.32, delay: open ? time * 0.26 : 0 }}
          >
            <button
              type="button"
              className="source-stack__tap source-stack__arrow"
              aria-label="Previous"
              onClick={() => select(index - 1, -1)}
            >
              <CaretLeft size={16} weight="bold" aria-hidden="true" />
            </button>
            <button
              type="button"
              className="source-stack__tap source-stack__arrow"
              aria-label="Next"
              onClick={() => select(index + 1, 1)}
            >
              <CaretRight size={16} weight="bold" aria-hidden="true" />
            </button>
          </motion.div>
        </div>
        <motion.div
          id={id}
          className="source-stack__clip"
          aria-hidden={!open}
          initial={false}
          animate={{ gridTemplateRows: open ? '1fr' : '0fr', opacity: open ? 1 : 0 }}
          transition={{ ...spring, opacity: fade }}
          inert={!open}
        >
          <div className="source-stack__body">
            <div className="source-stack__page">
              <a
                className="source-stack__card"
                href={href}
                target={openInNewTab ? '_blank' : undefined}
                rel={openInNewTab ? 'noopener noreferrer' : undefined}
                aria-live="polite"
              >
                <AnimatePresence mode="popLayout" initial={false} custom={direction}>
                  <motion.span
                    key={index}
                    className="source-stack__slide"
                    custom={direction}
                    initial={{ opacity: 0, x: reduce ? 0 : direction * 26 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit="leave"
                    variants={{
                      leave: dir => ({
                        opacity: 0,
                        x: reduce ? 0 : -dir * 22,
                        pointerEvents: 'none',
                        transition: { duration: time * 0.36 }
                      })
                    }}
                    transition={{ ...spring, opacity: fade }}
                  >
                    <span className="source-stack__meta">
                      <span>{selected.publisher}</span>
                      <span>
                        {index + 1} / {count}
                      </span>
                    </span>
                    <span className="source-stack__headline">
                      {selected.title}
                      <span className="source-stack__external">
                        <ArrowUpRight size={17} weight="bold" aria-hidden="true" />
                      </span>
                    </span>
                    {showExcerpt && selected.excerpt && (
                      <span className="source-stack__excerpt">{selected.excerpt}</span>
                    )}
                  </motion.span>
                </AnimatePresence>
              </a>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
