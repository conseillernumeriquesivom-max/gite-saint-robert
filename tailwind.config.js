module.exports = {
  content: ["./pages/*.{html,js}", "./index.html", "./js/*.js"],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#F7F6F4",
          100: "#EFEDE9",
          200: "#E0DCD4",
          300: "#D0CAC0",
          400: "#ADA395",
          500: "#8B7D6B", // warm limestone foundation
          600: "#7D7061",
          700: "#6B5F51",
          800: "#594F42",
          900: "#473F34",
          DEFAULT: "#8B7D6B"
        },
        secondary: {
          50: "#F2F4F6",
          100: "#E5E9ED",
          200: "#CBD4DB",
          300: "#B1BFC9",
          400: "#7D95A5",
          500: "#4A5D6C", // medieval blue depth
          600: "#435462",
          700: "#394652",
          800: "#2F3842",
          900: "#252D35",
          DEFAULT: "#4A5D6C"
        },
        accent: {
          50: "#FBF8F4",
          100: "#F7F1E9",
          200: "#EFE3D3",
          300: "#E7D5BD",
          400: "#DDBF91",
          500: "#D4A574", // sunset gold highlights
          600: "#BF9569",
          700: "#A07E58",
          800: "#816647",
          900: "#6A5439",
          DEFAULT: "#D4A574"
        },
        background: "#FAFAF8", // soft parchment canvas
        surface: "#F5F4F2", // subtle stone texture
        text: {
          primary: "#2C2B28", // rich charcoal readability
          secondary: "#6B6A67" // muted stone hierarchy
        },
        success: {
          50: "#F4F7F2",
          100: "#E9EFE5",
          200: "#D3E0CB",
          300: "#BDD0B1",
          400: "#91B17D",
          500: "#6B8E5A", // forest green confirmation
          600: "#618051",
          700: "#516B44",
          800: "#415637",
          900: "#35472D",
          DEFAULT: "#6B8E5A"
        },
        warning: {
          50: "#FAF7F4",
          100: "#F5EFE9",
          200: "#EBDFD3",
          300: "#E1CFBD",
          400: "#CDAF91",
          500: "#C4956C", // amber caution
          600: "#B18762",
          700: "#947152",
          800: "#775B42",
          900: "#624A36",
          DEFAULT: "#C4956C"
        },
        error: {
          50: "#F6F3F2",
          100: "#EDE7E5",
          200: "#DBCFCB",
          300: "#C9B7B1",
          400: "#B89C8B",
          500: "#A67C6A", // terracotta alert
          600: "#957060",
          700: "#7D5E50",
          800: "#654B40",
          900: "#533E34",
          DEFAULT: "#A67C6A"
        },
        border: "#E5E3E0" // stone gray borders
      },
      fontFamily: {
        sans: ['Source Sans Pro', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
        playfair: ['Playfair Display', 'serif'],
        source: ['Source Sans Pro', 'sans-serif']
      },
      fontWeight: {
        normal: '400',
        semibold: '600',
        bold: '700'
      },
      boxShadow: {
        'stone': '0 4px 12px rgba(139, 125, 107, 0.15)',
        'stone-lg': '0 8px 24px rgba(139, 125, 107, 0.2)'
      },
      transitionDuration: {
        'gentle': '300ms'
      },
      transitionTimingFunction: {
        'gentle': 'ease-out'
      },
      borderColor: {
        DEFAULT: '#E5E3E0'
      }
    },
  },
  plugins: [],
}