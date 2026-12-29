import { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { usePageTransition } from './PageTransition';

interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  external?: boolean;
  type?: 'button' | 'submit' | 'reset';
  onClick?: (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => void;
  variant?: 'gold' | 'outline-light' | 'outline-dark' | 'emerald';
  className?: string;
  showArrow?: boolean;
}

/**
 * Unified high-contrast luxury button system:
 * - Dark surfaces (`outline-light`): 1px #C8A464 border, #F5F2EC text -> #C8A464 wipe + #0E0D0B text
 * - Light surfaces (`outline-dark` / `emerald`): solid #0E0D0B fill, #F5F2EC text -> #C8A464 wipe + #0E0D0B text
 * - Gold (`gold`): solid #C8A464 fill, #0E0D0B text -> warm #DFC394 wipe + #0E0D0B text
 */
export function MagneticButton({
  children,
  href,
  external = false,
  type = 'button',
  onClick,
  variant = 'outline-light',
  className = '',
  showArrow = true,
}: MagneticButtonProps) {
  const { navigateTo } = usePageTransition();
  const ref = useRef<HTMLDivElement | null>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 320, damping: 24, mass: 0.4 });
  const sy = useSpring(my, { stiffness: 320, damping: 24, mass: 0.4 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = el.getBoundingClientRect();
    mx.set((e.clientX - (rect.left + rect.width / 2)) * 0.14);
    my.set((e.clientY - (rect.top + rect.height / 2)) * 0.14);
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const isGold = variant === 'gold';
  const isDarkOutline = variant === 'outline-light';

  const restClasses = isGold
    ? 'border-[#D4B47A] bg-[#D4B47A] text-[#2A0E14] hover:border-[#E5CAA0] hover:text-[#2A0E14]'
    : isDarkOutline
      ? 'border-[#D4B47A] bg-transparent text-[#F7F4EF] hover:border-[#D4B47A] hover:text-[#2A0E14]'
      : 'border-[#2A0E14] bg-[#2A0E14] text-[#F7F4EF] hover:border-[#D4B47A] hover:text-[#2A0E14]';

  const sweepBg = isGold ? 'bg-[#E5CAA0]' : 'bg-[#D4B47A]';

  const arrowBadge = isGold
    ? 'bg-[#2A0E14] text-[#D4B47A]'
    : 'bg-[#D4B47A] text-[#2A0E14] group-hover:bg-[#2A0E14] group-hover:text-[#D4B47A]';

  const classes = `group relative inline-flex w-fit items-center justify-center gap-3.5 overflow-hidden rounded-full border py-2.5 pl-6 ${
    showArrow ? 'pr-2.5' : 'pr-6'
  } text-[11px] font-medium uppercase tracking-[0.2em] transition-colors duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4B47A] ${restClasses} ${className}`;

  const inner = (
    <>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 origin-left scale-x-0 transition-transform duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 ${sweepBg}`}
      />
      <span className="relative z-10 whitespace-nowrap">{children}</span>
      {showArrow && (
        <span
          aria-hidden="true"
          className={`relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${arrowBadge}`}
        >
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:translate-x-0.5" />
        </span>
      )}
    </>
  );

  return (
    <motion.div
      ref={ref}
      style={{ x: sx, y: sy }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="inline-block"
    >
      {href ? (
        external ? (
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            onClick={onClick as React.MouseEventHandler<HTMLAnchorElement> | undefined}
            className={classes}
          >
            {inner}
          </a>
        ) : (
          <a
            href={href}
            onClick={(e) => {
              onClick?.(e);
              if (!e.defaultPrevented) {
                e.preventDefault();
                navigateTo(href);
              }
            }}
            className={classes}
          >
            {inner}
          </a>
        )
      ) : (
        <button
          type={type}
          onClick={onClick as React.MouseEventHandler<HTMLButtonElement> | undefined}
          className={classes}
        >
          {inner}
        </button>
      )}
    </motion.div>
  );
}
