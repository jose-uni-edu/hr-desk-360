import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// Vite ayarları: React ve Tailwind CSS eklentilerini kullanıyoruz
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Grafik kütüphanesi (Recharts) büyük olduğu için boyut uyarı sınırını yükseltiyoruz
  build: { chunkSizeWarningLimit: 1000 },
})
