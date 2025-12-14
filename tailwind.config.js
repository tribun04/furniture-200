/** @type {import(&#39;tailwindcss&#39;).Config} */
module.exports = {
  content: [
 "./src/**/*.{js,jsx,ts,tsx}"
  
  ],
  theme: {
  extend: {
    animation: {
      'slow-spin': 'spin 5s linear infinite', // Custom spin animation
    },

    transform: ['hover', 'group-hover'],
    translate: ['hover', 'group-hover'],
    scale: ['hover', 'group-hover'],
    colors: {
      brandColor: "#7a2123",
      customDark: '#7a2123',  // Fixed key name
      customLight: '#b03a3e',  // Fixed key name
    },
    
    backgroundImage: {
      'custom-gradient': 'linear-gradient(135deg, #7a2123, #b03a3e)',
    },
    secondary: {
      DEFAULT: '#6574cd',
      dark: '#5661b3'
    },
    danger: {
      DEFAULT: '#e3342f',
      dark: '#cc1f1a'
    }


  },
  },
  plugins: [],
  };