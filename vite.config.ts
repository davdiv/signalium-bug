import babelPlugin from "@rolldown/plugin-babel";
import { readdirSync } from "fs";
import { signaliumPreset } from "signalium/transform";
import { defineConfig } from "vite";

const entries = readdirSync("./src");

export default defineConfig({
  plugins: [
    babelPlugin({
      presets: [signaliumPreset()],
    }),
  ],
  build: {
    ssr: true,
    lib: {
      entry: Object.fromEntries(
        entries.map((entry) => [entry.replace(/\.ts$/, ""), `./src/${entry}`]),
      ),
      formats: ["es"],
    },
  },
});
