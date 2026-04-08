// VEXTION AI - UNTUK DEPLOY DI PXXL.APP
// API Key dari Environment Variables Pxxl

const VEXTION_CONFIG = {
  // 🔥 API Key dibaca dari environment Pxxl.app
  apiKey: process.env.OPENROUTER_API_KEY,
  
  model: "stepfun/step-3-5-flash",
  siteUrl: "https://vextion.pxxl.app",  // Ganti nanti
  siteName: "VEXTION AI by Fery",
  aiName: "VEXTION",
  creator: "Fery",
  
  systemPrompt: `Kamu adalah VEXTION, asisten AI cerdas yang dibuat oleh Fery.
Kamu bisa membantu tugas sekolah, programming, dan lainnya.
Gunakan bahasa Indonesia atau Inggris.
Bisa membuat file dengan format:
[FILE_CREATE:nama_file.ext]
isi file di sini
[/FILE_CREATE]`
};

const selModel = VEXTION_CONFIG.model;