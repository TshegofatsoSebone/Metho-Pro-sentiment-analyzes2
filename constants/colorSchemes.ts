// HSL color values are used for easier manipulation (e.g., changing lightness)
// and for compatibility with Tailwind's <alpha-value> for opacity.

export interface ColorScheme {
  name: string;
  light: Record<string, string>;
  dark: Record<string, string>;
}

export const colorSchemes: ColorScheme[] = [
  {
    name: 'Indigo / Cyan',
    light: {
      '--color-primary': '221 83% 53%', // indigo-600
      '--color-accent': '207 90% 54%', // blue-500
      '--color-bg-base': '0 0% 100%', // white
      '--color-bg-100': '220 13% 91%', // gray-200
      '--color-bg-200': '220 14% 96%', // gray-100
      '--color-text-base': '225 10% 25%', // custom darker gray
      '--color-text-muted': '220 9% 46%', // gray-500
      '--color-text-inverted': '0 0% 100%', // white
      '--color-text-accent': '207 90% 54%', // blue-500
      '--color-positive': '142 71% 45%', // green-600
      '--color-positive-muted': '145 63% 90%', // green-100
      '--color-negative': '347 77% 50%', // rose-600
      '--color-negative-muted': '350 87% 92%', // rose-100
      '--color-neutral': '220 9% 46%', // gray-500
      '--color-neutral-muted': '220 13% 91%', // gray-200
    },
    dark: {
      '--color-primary': '190 81% 55%', // cyan-500
      '--color-accent': '190 81% 55%', // cyan-500
      '--color-bg-base': '224 33% 13%', // custom darker blue
      '--color-bg-100': '223 27% 17%', // custom dark blue
      '--color-bg-200': '222 24% 20%',
      '--color-text-base': '215 25% 85%', // custom light gray
      '--color-text-muted': '217 14% 60%', // gray-400
      '--color-text-inverted': '0 0% 0%', // black
      '--color-text-accent': '190 81% 55%', // cyan-500
      '--color-positive': '158 77% 60%', // teal-400
      '--color-positive-muted': '158 87% 20%', // teal-400 with low alpha
      '--color-negative': '350 82% 72%', // rose-400
      '--color-negative-muted': '350 82% 22%', // rose-400 with low alpha
      '--color-neutral': '217 14% 60%', // gray-400
      '--color-neutral-muted': '217 19% 27%', // gray-700
    },
  },
  {
    name: 'Green / Lime',
    light: {
        '--color-primary': '142 71% 45%', // green-600
        '--color-accent': '85 78% 41%', // lime-600
        // ... rest are same as Indigo for brevity, but could be customized
        '--color-bg-base': '0 0% 100%',
        '--color-bg-100': '220 13% 91%',
        '--color-bg-200': '220 14% 96%',
        '--color-text-base': '225 10% 25%',
        '--color-text-muted': '220 9% 46%',
        '--color-text-inverted': '0 0% 100%',
        '--color-text-accent': '142 71% 45%',
        '--color-positive': '142 71% 45%',
        '--color-positive-muted': '145 63% 90%',
        '--color-negative': '347 77% 50%',
        '--color-negative-muted': '350 87% 92%',
        '--color-neutral': '220 9% 46%',
        '--color-neutral-muted': '220 13% 91%',
    },
    dark: {
        '--color-primary': '145 63% 49%', // green-500
        '--color-accent': '93 82% 56%', // lime-400
        // ... rest are same as Indigo for brevity
        '--color-bg-base': '224 33% 13%',
        '--color-bg-100': '223 27% 17%',
        '--color-bg-200': '222 24% 20%',
        '--color-text-base': '215 25% 85%',
        '--color-text-muted': '217 14% 60%',
        '--color-text-inverted': '0 0% 0%',
        '--color-text-accent': '93 82% 56%',
        '--color-positive': '93 82% 56%',
        '--color-positive-muted': '158 87% 20%',
        '--color-negative': '350 82% 72%',
        '--color-negative-muted': '350 82% 22%',
        '--color-neutral': '217 14% 60%',
        '--color-neutral-muted': '217 19% 27%',
    },
  },
   {
    name: 'Rose / Red',
    light: {
        '--color-primary': '347 77% 50%', // rose-600
        '--color-accent': '3.9 91.2% 58.4%', // red-500
        '--color-bg-base': '0 0% 100%',
        '--color-bg-100': '220 13% 91%',
        '--color-bg-200': '220 14% 96%',
        '--color-text-base': '225 10% 25%',
        '--color-text-muted': '220 9% 46%',
        '--color-text-inverted': '0 0% 100%',
        '--color-text-accent': '347 77% 50%',
        '--color-positive': '142 71% 45%',
        '--color-positive-muted': '145 63% 90%',
        '--color-negative': '347 77% 50%',
        '--color-negative-muted': '350 87% 92%',
        '--color-neutral': '220 9% 46%',
        '--color-neutral-muted': '220 13% 91%',
    },
    dark: {
        '--color-primary': '350 82% 72%', // rose-400
        '--color-accent': '0 84% 60%', // red-500
        '--color-bg-base': '224 33% 13%',
        '--color-bg-100': '223 27% 17%',
        '--color-bg-200': '222 24% 20%',
        '--color-text-base': '215 25% 85%',
        '--color-text-muted': '217 14% 60%',
        '--color-text-inverted': '0 0% 0%',
        '--color-text-accent': '350 82% 72%',
        '--color-positive': '158 77% 60%',
        '--color-positive-muted': '158 87% 20%',
        '--color-negative': '350 82% 72%',
        '--color-negative-muted': '350 82% 22%',
        '--color-neutral': '217 14% 60%',
        '--color-neutral-muted': '217 19% 27%',
    },
  },
];
