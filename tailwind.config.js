module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Base colors
        primary: 'var(--primary)',
        shade: 'var(--shade)',
        text: 'var(--textColor)',
        // logo
        logoText: 'var(--logoText)',

        // bg
        bg: {
          main: 'var(--bgMain)',
          container: 'var(--bgContainer)',
          header: 'var(--bgHeader)',
          search: 'var(--bgSearch)',
        },

        // Sidebar
        'sidebar': {
          active: 'var(--sidebarActive)',
          inactive: 'var(--sidebarInactive)',
        },

        // Table
        table: {
          text: 'var(--tableText)', // text-table-text
          border: 'var(--tableBorder)', // border-table-border
        },

        download: 'var(--downloadbtn)', // bg-download
        profile: {
          model: 'var(--bgProfModel)', // bg-profile-model
          shade: 'var(--divShade)', // bg-profile-shade
          info: 'var(--profileInfoText)', // text-profile-info
        },

        // Charts
        chart: 'var(--chartText)', // text-chart

        // Cards
        card: {
          image: 'var(--cardImgBg)', // bg-card-image
          id: 'var(--cardIdShade)', // bg-card-id
          shade: 'var(--carddivShade)', // bg-card-shade
        },

        // Admin
        admin: {
          popup: 'var(--adminPopBg)', // bg-admin-popup
        },

        // Modals
        modal: {
          overlay: 'var(--modaleShade)', // bg-modal-overlay
          bg: 'var(--modeleBg)', // bg-modal-background
        },
        textInitial: 'var(--textInitial)',

        // tabs
        tabs: {
          inactiveHover: 'var(--tabsInactiveHover)'
        },
        // ngo Profile
        ngo: {
          bgShade: 'var(--bgShade)',
          border: 'var(--ngoBorder)',
          heading: 'var(--ngoHeading)',
          bgDocu: 'var(--ngoBgDocu)',
          para: 'var(--ngoPara)',
          paraHead: 'var(--ngoParaHead)',
          boxbg: 'var(--ngoBoxesBg)',
          boxtext: 'var(--ngoBoxestext)',
        },
        // user Profile
        user: {
          bg: 'var(--bguser)',
          bginput: 'var(--bginputuser)',
          acctext: 'var(--useracctext)',
          bgblue50: 'var(--userbgblue50)',
          bggreen50: 'var(--userbggree50)',
          bgblue100: 'var(--userbgblue100)',
          bggreen100: 'var(--userbggree100)',
        }
      },
      animation: {
        rotate: 'rotate 10s linear infinite',
      },
      keyframes: {
        rotate: {
          '0%': { transform: 'rotate(0deg) scale(10)' },
          '100%': { transform: 'rotate(-360deg) scale(10)' },
        },
      },
    },
  },
  plugins: [],
}