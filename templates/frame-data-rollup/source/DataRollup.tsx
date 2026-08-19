// frame-data-rollup — Native Remotion data visualization template.
// Enhanced for 9:16 vertical, 16:9 widescreen, and 1:1 square formats.
// Features:
// - Protected headroom: bars and value labels never collide with multiline titles.
// - Smart unit placement: short units remain inline; long units become clean sub-labels/badges.
// - Smooth spring animations and tabular mono counter rollups.
// - Modern aesthetic with capsule bars, subtle glow, and clean typographic hierarchy.

import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

export interface DataRollupItem {
  label: string;
  value: number;
}

export interface DataRollupProps {
  data: {
    title?: string;
    /** Optional unit suffix shown with rolled numbers, e.g. "GB", "%", "names / year". */
    unit?: string;
    items: DataRollupItem[];
  };
  /** Accent color for the bars + rolled numbers. */
  accent?: string;
  background?: string;
  foreground?: string;
}

const SYSTEM_SANS =
  '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif';
const SYSTEM_MONO =
  'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace';

const DEFAULTS: Required<Omit<DataRollupProps, 'data'>> = {
  accent: '#FF5A2C',
  background: '#0B0F17',
  foreground: '#F8FAFC',
};

/** Format a rolled number cleanly. */
function fmt(n: number, isInteger: boolean): string {
  if (isInteger) {
    return Math.round(n).toLocaleString('en-US');
  }
  return (Math.round(n * 10) / 10).toLocaleString('en-US', { minimumFractionDigits: 1 });
}

export const DataRollup: React.FC<DataRollupProps> = (props) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  const data = props.data ?? { items: [] };
  const items = Array.isArray(data.items) ? data.items : [];
  const accent = props.accent ?? DEFAULTS.accent;
  const background = props.background ?? DEFAULTS.background;
  const foreground = props.foreground ?? DEFAULTS.foreground;
  const rawUnit = (data.unit ?? '').trim();

  // Determine if unit is short (inline) or long (sub-badge)
  const isShortUnit = rawUnit.length > 0 && rawUnit.length <= 4 && !rawUnit.includes('/');
  const isPortrait = height > width;

  // Bar-height scaling
  const values = items.map((it) => (Number.isFinite(it.value) ? it.value : 0));
  const maxValue = Math.max(1, ...values);
  const positives = values.filter((v) => v > 0);
  const minPositive = positives.length > 0 ? Math.min(...positives) : maxValue;
  const useLog = minPositive > 0 && maxValue / minPositive >= 50;

  // Max fraction of chart area a bar can take:
  // In portrait (9:16), cap at 52% of chart area to guarantee generous headroom under title.
  // In landscape (16:9), cap at 60%.
  const maxBarFraction = isPortrait ? 0.52 : 0.60;

  const heightFrac = (value: number): number => {
    if (value <= 0) return 0;
    if (!useLog) return (value / maxValue) * maxBarFraction;
    const logMin = Math.log(minPositive);
    const logMax = Math.log(maxValue);
    const t = (Math.log(value) - logMin) / (logMax - logMin || 1);
    return (0.22 + t * 0.78) * maxBarFraction;
  };

  // Title entrance animation
  const titleProgress = spring({ frame, fps, config: { damping: 200 } });
  const titleY = interpolate(titleProgress, [0, 1], [24, 0]);

  // Layout metrics
  const padX = Math.round(width * (isPortrait ? 0.09 : 0.08));
  const titleTop = Math.round(height * (isPortrait ? 0.09 : 0.10));
  const titleFontSize = Math.round(
    isPortrait
      ? Math.min(width * 0.062, height * 0.042)
      : Math.min(height * 0.065, width * 0.045)
  );

  // Position chart with safe margin below title
  const chartTop = data.title
    ? Math.round(height * (isPortrait ? 0.32 : 0.26))
    : Math.round(height * (isPortrait ? 0.20 : 0.16));
  const chartBottom = Math.round(height * (isPortrait ? 0.78 : 0.82));
  const chartHeight = chartBottom - chartTop;

  const totalSlots = Math.max(1, items.length);
  const slotW = (width - padX * 2) / totalSlots;
  const maxBarW = Math.round(width * (isPortrait ? 0.20 : 0.12));
  const barW = Math.min(Math.round(slotW * 0.56), maxBarW);

  // Dynamic font size for values so they never overflow their slot
  const valFontSize = Math.round(
    isPortrait
      ? Math.min(height * 0.038, slotW * 0.20)
      : Math.min(height * 0.045, slotW * 0.24)
  );

  const labelFontSize = Math.round(
    isPortrait
      ? Math.min(height * 0.024, slotW * 0.15)
      : Math.min(height * 0.028, slotW * 0.16)
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: background,
        fontFamily: SYSTEM_SANS,
        color: foreground,
        overflow: 'hidden',
      }}
    >
      {/* Background ambient gradient */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '100%',
          background: `radial-gradient(ellipse 80% 50% at 50% 20%, ${accent}14 0%, transparent 70%)`,
          pointerEvents: 'none',
        }}
      />

      {/* Title & Unit Header */}
      {data.title ? (
        <div
          style={{
            position: 'absolute',
            top: titleTop,
            left: padX,
            right: padX,
            opacity: titleProgress,
            transform: `translateY(${titleY}px)`,
          }}
        >
          <div
            style={{
              fontSize: titleFontSize,
              fontWeight: 800,
              letterSpacing: '-0.025em',
              lineHeight: 1.2,
              color: foreground,
              maxWidth: '92%',
            }}
          >
            {data.title}
          </div>

          {/* Unit pill badge under title when unit is long */}
          {!isShortUnit && rawUnit ? (
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                marginTop: Math.round(height * 0.012),
                padding: `${Math.round(height * 0.005)}px ${Math.round(width * 0.02)}px`,
                borderRadius: 999,
                backgroundColor: `${accent}1F`,
                border: `1px solid ${accent}4D`,
                color: accent,
                fontSize: Math.round(titleFontSize * 0.44),
                fontWeight: 600,
                letterSpacing: '0.02em',
                textTransform: 'uppercase',
              }}
            >
              <span>Đơn vị:</span>
              <span style={{ color: foreground }}>{rawUnit}</span>
            </div>
          ) : null}
        </div>
      ) : null}

      {/* Chart Bars & Metrics */}
      {items.map((it, i) => {
        const value = Number.isFinite(it.value) ? it.value : 0;

        // Staggered cascade animation
        const delay = i * Math.round(fps * 0.12);
        const grow = spring({
          frame: frame - delay,
          fps,
          config: { damping: 15, mass: 0.8, stiffness: 85 },
        });

        const barHeight = Math.max(4, heightFrac(value) * chartHeight * grow);
        const rolled = value * grow;
        const cx = padX + slotW * i + slotW / 2;

        return (
          <React.Fragment key={`${it.label}-${i}`}>
            {/* Number callout above bar */}
            <div
              style={{
                position: 'absolute',
                left: cx - slotW / 2,
                width: slotW,
                bottom: height - chartBottom + barHeight + Math.round(height * 0.018),
                textAlign: 'center',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'flex-end',
                opacity: grow,
                pointerEvents: 'none',
              }}
            >
              {/* Value */}
              <div
                style={{
                  fontFamily: SYSTEM_MONO,
                  fontSize: valFontSize,
                  fontWeight: 800,
                  color: accent,
                  letterSpacing: '-0.03em',
                  lineHeight: 1.1,
                  fontVariantNumeric: 'tabular-nums',
                  textShadow: `0 2px 16px ${accent}66`,
                }}
              >
                {fmt(rolled, Number.isInteger(it.value))}
                {isShortUnit ? ` ${rawUnit}` : ''}
              </div>

              {/* Sub-label for long unit (e.g. names/year) */}
              {!isShortUnit && rawUnit ? (
                <div
                  style={{
                    fontFamily: SYSTEM_SANS,
                    fontSize: Math.round(valFontSize * 0.42),
                    fontWeight: 600,
                    color: `${foreground}B3`,
                    letterSpacing: '0.01em',
                    marginTop: 4,
                    lineHeight: 1.2,
                    maxWidth: slotW * 0.9,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {rawUnit}
                </div>
              ) : null}
            </div>

            {/* The Capsule Bar */}
            <div
              style={{
                position: 'absolute',
                left: cx - barW / 2,
                width: barW,
                bottom: height - chartBottom,
                height: barHeight,
                background: `linear-gradient(180deg, ${accent} 0%, ${accent}E6 70%, ${accent}B3 100%)`,
                borderRadius: `${Math.round(barW * 0.35)}px ${Math.round(barW * 0.35)}px ${Math.round(barW * 0.1)}px ${Math.round(barW * 0.1)}px`,
                boxShadow: `0 4px 24px ${accent}40, inset 0 1px 0 rgba(255,255,255,0.35)`,
                transformOrigin: 'bottom center',
              }}
            />

            {/* Label below the baseline */}
            <div
              style={{
                position: 'absolute',
                left: cx - slotW / 2,
                width: slotW,
                top: chartBottom + Math.round(height * 0.022),
                textAlign: 'center',
                color: foreground,
                fontSize: labelFontSize,
                fontWeight: 600,
                letterSpacing: '-0.01em',
                lineHeight: 1.25,
                opacity: interpolate(grow, [0, 0.4], [0, 0.9], {
                  extrapolateRight: 'clamp',
                }),
                padding: '0 6px',
              }}
            >
              {it.label}
            </div>
          </React.Fragment>
        );
      })}

      {/* Modern Baseline Rule */}
      <div
        style={{
          position: 'absolute',
          left: padX,
          right: padX,
          top: chartBottom,
          height: 2,
          background: `linear-gradient(90deg, transparent 0%, ${foreground}33 15%, ${foreground}33 85%, transparent 100%)`,
        }}
      />
    </AbsoluteFill>
  );
};
