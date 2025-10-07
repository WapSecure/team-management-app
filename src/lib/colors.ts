export const colors = {
    primary: {
      blue: '#1659E6',
      darkBlue: '#1348C4',
      lightBlue: '#299CCA'
    },
    semantic: {
      destructive: '#E43A39',
      darkDestructive: '#d32f2f',
      success: '#10B981',
      warning: '#F59E0B'
    },
    neutral: {
      white: '#FFFFFF',
      gray50: '#F9FAFB',
      gray100: '#F3F4F6',
      gray200: '#E5E7EB',
      gray300: '#D1D5DB',
      gray400: '#9CA3AF',
      gray500: '#6B7280',
      gray600: '#4B5563',
      gray700: '#374151',
      gray800: '#1F2937',
      gray900: '#111827'
    }
  } as const;
  
  export type ColorKey = keyof typeof colors;