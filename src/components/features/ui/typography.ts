const bodySize = 'text-[18px] leading-relaxed md:text-[23px]';

export const type = {
  h1: 'm-0 text-[30px] font-semibold leading-[1.1] tracking-[-0.03em] text-text-primary md:text-[50px]',
  h2: 'm-0 text-[28px] font-semibold leading-[1.1] tracking-[-0.03em] text-text-primary md:text-[48px]',
  h3: 'm-0 text-[26px] font-semibold leading-[1.15] tracking-[-0.02em] text-text-primary md:text-[45px]',
  bodySize,
  body: `m-0 ${bodySize} text-text-secondary`,
  lead: `m-0 ${bodySize} text-text-secondary`,
  eyebrow: 'm-0 text-sm font-medium text-primary-700',
  button: 'text-[min(1.125rem,18px)]',
} as const;
