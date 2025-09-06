// Theme tokens for AL Shaheen Business
export const theme = {
  colors: {
    // Brand palette
    background: '#0B0B0C',      // Near-black background
    cyberBlue: '#00D1FF',       // Primary accent
    magenta: '#FF2A8A',         // Secondary accent
    electricPurple: '#7A5CFF',  // Tertiary accent
    
    // Neutrals
    slate: '#1B1F2A',           // Dark neutral
    silver: '#C0C7D1',          // Light neutral
    
    // States
    white: '#FFFFFF',
    black: '#000000',
  },
  
  spacing: {
    xs: '0.25rem',    // 4px
    sm: '0.5rem',     // 8px
    md: '1rem',       // 16px
    lg: '1.5rem',     // 24px
    xl: '2rem',       // 32px
    xxl: '3rem',      // 48px
    xxxl: '4rem',     // 64px
  },
  
  borderRadius: {
    sm: '0.375rem',   // 6px
    md: '0.5rem',     // 8px
    lg: '0.75rem',    // 12px
    xl: '1rem',       // 16px
    xxl: '1.5rem',    // 24px
  },
  
  fonts: {
    arabic: 'Noto Kufi Arabic',
    english: 'Inter',
  },
  
  shadows: {
    glow: '0 0 40px rgba(0, 209, 255, 0.3)',
    glowMagenta: '0 0 40px rgba(255, 42, 138, 0.3)',
    subtle: '0 4px 20px rgba(0, 0, 0, 0.1)',
    card: '0 8px 32px rgba(0, 0, 0, 0.2)',
  },
  
  gradients: {
    hero: 'linear-gradient(135deg, rgba(0, 209, 255, 0.1) 0%, rgba(255, 42, 138, 0.1) 100%)',
    heroDark: 'linear-gradient(135deg, rgba(11, 11, 12, 0.9) 0%, rgba(27, 31, 42, 0.9) 100%)',
    accent: 'linear-gradient(90deg, #00D1FF 0%, #FF2A8A 50%, #7A5CFF 100%)',
  }
} as const;

export type Theme = typeof theme;