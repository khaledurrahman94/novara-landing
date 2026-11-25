const bodySize = 'text-[min(1.125rem,18px)] leading-relaxed xl:text-[min(1.4375rem,23px)]';

export const type = {
  h1: 'm-0 text-[min(1.875rem,30px)] font-semibold leading-[1.1] tracking-[-0.03em] text-text-primary xl:text-[min(3.125rem,50px)]',
  h2: 'm-0 text-[min(1.75rem,28px)] font-semibold leading-[1.1] tracking-[-0.03em] text-text-primary xl:text-[min(3rem,48px)]',
  h3: 'm-0 text-[min(1.625rem,26px)] font-semibold leading-[1.15] tracking-[-0.02em] text-text-primary xl:text-[min(2.8125rem,45px)]',
  bodySize,
  body: `m-0 ${bodySize} text-text-secondary`,
  lead: `m-0 ${bodySize} text-text-secondary`,
  eyebrow: 'm-0 text-sm font-medium text-primary-700',
  button: 'text-[min(1.125rem,18px)] xl:text-[min(1.4375rem,23px)]',
} as const;
