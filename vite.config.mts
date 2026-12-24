import fs from "node:fs";
import path from "node:path";

import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { contentData } from "./scripts/content-data.mjs";

const SUPPORTED_IMAGE_MIME_TYPES: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
};

function getMimeType(filePath: string) {
  const extension = path.extname(filePath).toLowerCase();
  return SUPPORTED_IMAGE_MIME_TYPES[extension] ?? "application/octet-stream";
}

function fotosDevServerPlugin(): Plugin {
  const fotosDir = path.resolve(import.meta.dirname, "fotos");

  return {
    name: "fotos-dev-server",
    apply: "serve",
    configureServer(server) {
      if (!fs.existsSync(fotosDir)) {
        server.config.logger.warn(
          `[fotos] Dizini bulunamadı: ${fotosDir}. Blog görselleri yerel geliştirmede servis edilemeyecek.`,
        );
        return;
      }

      server.middlewares.use(async (req, res, next) => {
        const url = req.url ? decodeURIComponent(req.url.split("?")[0]) : "";

        if (!url.startsWith("/fotos/")) {
          return next();
        }

        const relativePath = url.replace(/^\/fotos\//, "");
        const absolutePath = path.join(fotosDir, relativePath);

        if (!absolutePath.startsWith(fotosDir)) {
          return next();
        }

        try {
          const stats = await fs.promises.stat(absolutePath);
          if (!stats.isFile()) {
            return next();
          }

          res.statusCode = 200;
          res.setHeader("Content-Type", getMimeType(absolutePath));
          res.setHeader("Cache-Control", "public, max-age=86400");

          if (req.method === "HEAD") {
            res.end();
            return;
          }

          fs.createReadStream(absolutePath)
            .on("error", (streamError) => {
              next(streamError as Error);
            })
            .pipe(res);
        } catch (error) {
          if ((error as NodeJS.ErrnoException).code === "ENOENT") {
            return next();
          }
          next(error as Error);
        }
      });
    },
  };
}

function fotosBuildCopyPlugin(): Plugin {
  const fotosDir = path.resolve(import.meta.dirname, "fotos");

  return {
    name: "fotos-build-copy",
    apply: "build",
    async generateBundle() {
      if (!fs.existsSync(fotosDir)) {
        this.warn(`[fotos] Dizini bulunamadı: ${fotosDir}. Blog görselleri çıktı klasörüne kopyalanmayacak.`);
        return;
      }

      // Recursive: the campaign pictures are in a folder of their own.
      const entries = await fs.promises.readdir(fotosDir, { withFileTypes: true, recursive: true });

      await Promise.all(
        entries
          .filter((entry) => entry.isFile())
          .map(async (entry) => {
            const filePath = path.join(entry.parentPath, entry.name);

            this.emitFile({
              type: "asset",
              fileName: `fotos/${path.relative(fotosDir, filePath)}`,
              source: await fs.promises.readFile(filePath),
            });
          }),
      );
    },
  };
}

/** Blog posts and campaigns as JSON under /data: computed once in development, written as files on build. */
function contentPlugin(): Plugin {
  return {
    name: "content-data",
    configureServer(server) {
      const data = contentData();
      server.middlewares.use((req, res, next) => {
        const value = data.get(decodeURIComponent((req.url ?? "").split("?")[0]));
        if (value === undefined) return next();
        res.setHeader("Content-Type", "application/json; charset=utf-8");
        res.end(JSON.stringify(value));
      });
    },
    generateBundle() {
      for (const [file, value] of contentData()) {
        this.emitFile({ type: "asset", fileName: file.slice(1), source: JSON.stringify(value) });
      }
    },
  };
}

export default defineConfig(({ isSsrBuild }) => ({
  publicDir: false,
  // The server bundle only renders HTML; the files belong to the browser build.
  plugins: [react(), ...(isSsrBuild ? [] : [fotosDevServerPlugin(), fotosBuildCopyPlugin(), contentPlugin()])],
  build: { outDir: "dist" },
}));
