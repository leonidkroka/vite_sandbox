import { defineConfig } from 'vite'
import ViteRails from 'vite-plugin-rails'
import checker from 'vite-plugin-checker'

export default defineConfig({
  plugins: [
    ViteRails({
      envVars: { RAILS_ENV: "development" },
      envOptions: { defineOn: "import.meta.env" },
      fullReload: {
        additionalPaths: ["config/routes.rb", "app/views/**/*"],
        delay: 300,
      },
    }),
    checker({
      typescript: true,
    }),
  ],
  build: { sourcemap: false },
  css: {
    preprocessorOptions: {
      scss: {
        quietDeps: true,
        silenceDeprecations: ['import', 'global-builtin', 'mixed-decls'],
      },
    },
  },
})
