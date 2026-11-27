# Chrome Web Store Listing Guide — Sarumpun Guard for WhatsApp

Panduan copywriting dan metadata SEO untuk membantu **Sarumpun Guard for WhatsApp — by Sarumpun Studio** mudah ditemukan di pencarian Chrome Web Store dan mematuhi kebijakan anti-spam Google.

> **Catatan Kebijakan Chrome Web Store:** Jangan menaruh daftar kata kunci bertumpuk (keyword stuffing) di bagian bawah deskripsi karena dapat menyebabkan penolakan review. Gunakan kata kunci secara alami dalam kalimat fitur.

---

## 1. Metadata Dasar

- **Extension Name (`manifest.json`):** `Sarumpun Guard for WhatsApp — by Sarumpun Studio`
- **Summary / Short Description (`manifest.json`, maks. 132 karakter):**
  `Privacy blur for WhatsApp Web: hide last message, chat, media, contact names & avatars with hover-to-reveal. By Sarumpun Studio.` *(128 karakter)*
- **Primary Category:** `Productivity` (atau `Communication` / `Privacy & Security`)
- **Languages:** `Indonesian`, `English`

---

## 2. Deskripsi Store Listing — Bahasa Indonesia (Rekomendasi Utama)

Salin teks berikut ke kolom **Description (Indonesian)** di Chrome Web Store Developer Dashboard:

```text
Lindungi privasi WhatsApp Web Anda di kantor, kafe, kampus, atau saat berbagi layar (screen sharing) bersama Sarumpun Guard for WhatsApp — by Sarumpun Studio.

Sarumpun Guard for WhatsApp adalah ekstensi privasi ringan untuk WhatsApp Web yang secara otomatis menyamarkan (blur) pesan terakhir, isi obrolan, foto, video, nama kontak, dan foto profil agar tidak mudah diintip orang di sekitar Anda.

FITUR PRIVASI UTAMA
• Blur Last Message: Sembunyikan preview pesan terakhir pada daftar chat di sidebar WhatsApp Web.
• Blur Isi Pesan Chat: Samarkan seluruh gelembung pesan pada ruang obrolan yang sedang dibuka.
• Blur Media, Foto, Video & Stiker: Buramkan gambar, video, stiker, dan preview tautan tanpa mengaburkan emoji teks.
• Blur Nama Kontak & Grup: Sembunyikan nama kontak dan judul grup di daftar chat maupun header obrolan.
• Blur Foto Profil (Avatar): Samarkan foto profil kontak dan grup agar identitas tetap terjaga.
• Blur Kotak Ketik Pesan: Samarkan teks balasan yang sedang Anda tulis sebelum dikirim.

KONTROL FLEKSIBEL & CEPAT
• Hover to Reveal (Arahkan Kursor untuk Mengintip): Cukup arahkan mouse ke pesan atau media untuk melihat isinya sementara, lalu otomatis ter-blur kembali saat kursor menjauh.
• Ketebalan Blur Kustom: Atur tingkat intensitas blur dari 3px hingga 20px sesuai kenyamanan mata.
• Pintasan Keyboard: Tekan Alt + Shift + S untuk toggle blur secara instan.
• Dua Bahasa (ID / EN): Mendukung antarmuka Bahasa Indonesia dan English.

100% LOKAL, RINGAN & PRIVAT
• Tanpa pelacakan, tanpa analitik, dan tanpa pengiriman data ke server eksternal.
• Semua preferensi disimpan secara lokal di browser Anda dan aktif seketika saat WhatsApp Web dimuat.

Dikembangkan oleh Sarumpun Studio.
```

---

## 3. Store Listing Description — English (Global Discoverability)

Tambahkan juga lokalisasi **English** di Chrome Web Store agar ekstensi muncul untuk pencarian global seperti *"WhatsApp Web privacy blur"*, *"hide last message"*, dan *"blur WhatsApp chat"*:

```text
Protect your WhatsApp Web privacy in offices, cafes, classrooms, or during screen sharing with Sarumpun Guard for WhatsApp — by Sarumpun Studio.

Sarumpun Guard for WhatsApp is a lightweight WhatsApp Web privacy extension that blurs last message previews, chat messages, media, contact names, and profile photos from shoulder surfers.

KEY PRIVACY FEATURES
• Blur Last Message: Hide recent message previews in the WhatsApp Web chat list sidebar.
• Blur Chat Messages: Blur message bubbles inside the active conversation.
• Blur Media & Stickers: Blur photos, videos, stickers, and link previews while keeping inline text emojis clear.
• Blur Contact & Group Names: Hide contact and group titles in both the sidebar and chat header.
• Blur Profile Photos: Mask contact and group avatars across WhatsApp Web.
• Blur Message Input: Hide outgoing text while you type.

FAST & FLEXIBLE CONTROLS
• Hover to Reveal: Move your cursor over any blurred message, name, or photo to temporarily reveal it.
• Adjustable Blur Intensity: Fine-tune blur strength from 3px to 20px.
• Keyboard Shortcut: Press Alt + Shift + S anytime to toggle privacy blur on or off.
• Bilingual UI: Switch cleanly between Indonesian (ID) and English (EN).

100% LOCAL & PRIVATE
• Zero tracking, zero analytics, and zero external data collection.
• All preferences stay locally in your Chrome storage and apply immediately when WhatsApp Web loads.

Crafted by Sarumpun Studio.
```

---

## 4. Pengisian Tab Privacy Practices (Saat Upload)

- **Single Purpose Description:**
  `Protects user privacy on WhatsApp Web by blurring last message previews, chat messages, media, contact names, profile photos, and message inputs locally in the browser.`
- **`storage` Permission Justification:**
  `Stores user privacy toggles, blur intensity, and UI language preference (ID/EN) locally in chrome.storage.local.`
- **Host Permission (`https://web.whatsapp.com/*`) Justification:**
  `Required to apply privacy blur CSS rules and observe WhatsApp Web DOM updates exclusively on web.whatsapp.com.`
- **Remote Code:** `No, I am not using Remote code`
