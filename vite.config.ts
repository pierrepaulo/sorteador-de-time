import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite configuration for a React + TypeScript application.  This file tells
// Vite to apply the React plugin so that it can correctly transform JSX/TSX
// syntax.  Most of the default Vite behaviour is sufficient for a small app
// like this one, so we keep the configuration minimal.
export default defineConfig({
  plugins: [react()],
});