import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
//import federation from '@originjs/vite-plugin-federation';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    // federation({
    //   name: "02-sinprus02",
    //   remotes: {
    //     libADMAUTO01: 'http://192.168.135.20:5002/assets/LIBADMAUTO01.js'
    //   },
    //   shared: ["react", "react-dom"]
    // })
  ],
  build: {
    modulePreload: false,
    target: "esnext",
    minify: false,
    cssCodeSplit: false
  }
})