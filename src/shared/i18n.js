(() => {
  'use strict';

  const I18N = {
    id: {
      brandName: 'Sarumpun Guard for WhatsApp',
      brandBy: 'by Sarumpun Studio',
      statusActive: 'Privasi Aktif',
      statusPaused: 'Dijeda',
      masterDescActive: 'Elemen sensitif di WhatsApp Web sedang disamarkan.',
      masterDescPaused: 'Mode blur sementara dimatikan.',
      sectionBlur: 'Pengaturan Blur',
      blurLastMessage: 'Blur Last Message',
      blurLastMessageDesc: 'Samarkan preview pesan terakhir di daftar chat',
      blurMessages: 'Blur Isi Pesan Chat',
      blurMessagesDesc: 'Samarkan gelembung pesan pada chat yang terbuka',
      blurMedia: 'Blur Media & Stiker',
      blurMediaDesc: 'Samarkan foto, video, stiker, dan preview tautan',
      blurNames: 'Blur Nama Kontak & Grup',
      blurNamesDesc: 'Samarkan nama di daftar chat dan header obrolan',
      blurAvatars: 'Blur Foto Profil',
      blurAvatarsDesc: 'Samarkan avatar kontak dan grup',
      blurInput: 'Blur Kotak Ketik Pesan',
      blurInputDesc: 'Samarkan teks yang sedang Anda ketik',
      sectionBehavior: 'Perilaku & Tampilan',
      hoverReveal: 'Hover untuk Mengintip',
      hoverRevealDesc: 'Arahkan kursor untuk membuka blur sementara',
      blurIntensity: 'Ketebalan Blur',
      shortcutsHint: 'Pintasan: Alt+Shift+S untuk aktif/nonaktifkan blur',
      footerText: 'Dibuat oleh Sarumpun Studio',
      themeSystem: 'Tema: Ikuti Browser (klik untuk ubah)',
      themeLight: 'Tema: Terang (klik untuk ubah)',
      themeDark: 'Tema: Gelap (klik untuk ubah)'
    },
    en: {
      brandName: 'Sarumpun Guard for WhatsApp',
      brandBy: 'by Sarumpun Studio',
      statusActive: 'Privacy Active',
      statusPaused: 'Paused',
      masterDescActive: 'Sensitive elements on WhatsApp Web are currently blurred.',
      masterDescPaused: 'Blur protection is temporarily paused.',
      sectionBlur: 'Blur Controls',
      blurLastMessage: 'Blur Last Message',
      blurLastMessageDesc: 'Hide last message previews in the chat list',
      blurMessages: 'Blur Chat Messages',
      blurMessagesDesc: 'Hide message bubbles in the active conversation',
      blurMedia: 'Blur Media & Stickers',
      blurMediaDesc: 'Hide photos, videos, stickers, and link previews',
      blurNames: 'Blur Contact & Group Names',
      blurNamesDesc: 'Hide names in the chat list and chat header',
      blurAvatars: 'Blur Profile Photos',
      blurAvatarsDesc: 'Hide contact and group avatars',
      blurInput: 'Blur Message Input',
      blurInputDesc: 'Hide the text you are currently typing',
      sectionBehavior: 'Behavior & Display',
      hoverReveal: 'Hover to Reveal',
      hoverRevealDesc: 'Temporarily unblur when hovering with your cursor',
      blurIntensity: 'Blur Intensity',
      shortcutsHint: 'Shortcut: Alt+Shift+S to toggle blur',
      footerText: 'Crafted by Sarumpun Studio',
      themeSystem: 'Theme: Follow Browser (click to switch)',
      themeLight: 'Theme: Light (click to switch)',
      themeDark: 'Theme: Dark (click to switch)'
    }
  };

  function getStrings(lang) {
    return I18N[lang] || I18N.id;
  }

  globalThis.SarumpunI18n = {
    I18N,
    getStrings
  };
})();
