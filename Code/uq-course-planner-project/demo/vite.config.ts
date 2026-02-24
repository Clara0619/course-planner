import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

export default defineConfig({
    plugins: [react()],
    // GitHub Pages: https://clara0619.github.io/course-planner/
    base: process.env.BASE_PATH ?? '/course-planner/',
    resolve: {
        extensions: [".js", ".jsx", ".ts", ".tsx", ".json"],
        alias: {
            "@": path.resolve(__dirname, "./src"),
        },
    },
    build: {
        target: "esnext",
        outDir: "build",
        // 代码分割优化
        rollupOptions: {
            output: {
                manualChunks: {
                    'react-vendor': ['react', 'react-dom'],
                    'ui-vendor': [
                        '@radix-ui/react-tabs',
                        '@radix-ui/react-select',
                        '@radix-ui/react-progress',
                        '@radix-ui/react-slider',
                        '@radix-ui/react-dialog',
                        '@radix-ui/react-label',
                    ],
                    'icons': ['lucide-react'],
                    'charts': ['recharts'],
                },
            },
        },
        // 生产环境优化
        minify: 'terser',
        terserOptions: {
            compress: {
                drop_console: true,
                drop_debugger: true,
            },
        },
        // 启用源码映射（仅开发环境）
        sourcemap: false,
        // 设置 chunk 大小警告限制
        chunkSizeWarningLimit: 1000,
    },
    server: {
        port: 8080,
        open: true,
        // 开发服务器优化
        hmr: {
            overlay: true,
        },
    },
    // 依赖预构建优化
    optimizeDeps: {
        include: [
            'react',
            'react-dom',
            'lucide-react',
            '@radix-ui/react-tabs',
            '@radix-ui/react-select',
        ],
    },
    // 性能优化
    esbuild: {
        logOverride: { 'this-is-undefined-in-esm': 'silent' },
    },
});
