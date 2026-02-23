// src/hooks/usecolors.js
import { useSelector } from 'react-redux';

export default function useColors() {
  // function usecolors() {

  const mode = useSelector((state) => state.Theme.themeMode);

  if (mode === 'dark') {
    return {
      logoText: '#fff',
      bgMain: '#0d0d0d',
      bgContainer: '#1d1b1b',
      bgHeader: "#141414",
      bgCard: '#312f2f',
      // sidebarActive
      sidebarActive: "#3090bc",
      sidebarInactive: "#a5adc6",
      // table
      bgTable: '#312f2f',
      tableText: "#c8c8c8",
      tableBorder: "#474747",
      tableHead: "#3090bc",
      // search box
      bgSearch: "#404040",
      // download btn
      downloadbtn: "#ffffff",
      // profile modele
      bgProfModel: '#3c4147',
      textColor: '#e7e7e7',
      // chart text
      chartText: "#fff",
      // profile div shade
      divShade: "#848484",
      profileInfoText: "#bcbcbc",
      // card
      cardImgBg: "#cdf5ff0a",
      cardIdShade: "#51505052",
      carddivShade: "#3f3f3f",
      // admin
      adminPopBg: "#3f3f3f",
      // modale 
      modaleShade: "#222222bf",
      modeleBg: "#202020"
    };
  } else {
    return {
      logoText: '#2e4765',
      bgMain: '#fff',
      bgContainer: '#EFF1F7',
      bgHeader: "#fff",
      bgCard: '#fff',
      // sidebarActive
      sidebarActive: "#3090bc",
      sidebarInactive: "#707278",
      // table
      bgTable: '#fff',
      tableText: "#6f6f6f",
      tableBorder: "#dadada",
      tableHead: "#3090bc",
      // search box
      bgSearch: "#F5F7FD",
      // download btn
      downloadbtn: "#525252",
      // profile modele
      bgProfModel: '#2e4765',
      textColor: '#000',
      // chart text
      chartText: "#000",
      // profile div shade
      divShade: "#cbcbcb",
      profileInfoText: "#878787",
      // card
      cardImgBg: "#F5FDFF",
      cardIdShade: "#F0F9FF",
      carddivShade: "#e2e2e2",
      // admin
      adminPopBg: "#e2edf0e3",
      // modale 
      modaleShade: "#ffffffa3",
      modeleBg: "#f2f8fd"
    };
  }
}

