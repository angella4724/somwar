import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// base: './' → GitHub Pages처럼 하위 주소(/저장소이름/)에 올려도 파일 경로가 깨지지 않는다
export default defineConfig({
  plugins: [react()],
  base: './',
});
