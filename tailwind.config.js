export default {
  content: [
    "./resources/**/*.blade.php",
    "./vendor/mkocansey/bladewind/resources/views/**/*.blade.php",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#C2410C',
          light: '#FED7AA',
          dark: '#7C2D12',
        },
        secondary: {
          DEFAULT: '#166534',
          light: '#BBF7D0',
          dark: '#14532D',
        },
        accent: '#F59E0B',
        surface: {
          light: '#FFFFFF',
          dark: '#0F172A',
        },
        muted: {
          light: '#F3F4F6',
          dark: '#1E293B',
        }
      }
    },
  },
  plugins: [],
}
