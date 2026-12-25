// 最简内容校验：只检查 Markdown 里的本地链接指向的文件是否存在
import { readdir, readFile, access } from "node:fs/promises";
import path from "node:path";

const SKIP = new Set([
    "node_modules",
    ".git",
    ".vitepress",
    ".handbook",
    ".workbuddy",
    ".pnpm-store",
    "dist",
]);

async function walk(dir) {
    const entries = await readdir(dir, { withFileTypes: true });
    const found = await Promise.all(
        entries.map((e) => {
            const full = path.join(dir, e.name);
            if (e.isDirectory()) return SKIP.has(e.name) ? [] : walk(full);
            return e.name.endsWith(".md") ? [full] : [];
        }),
    );
    return found.flat();
}

const exists = (p) =>
    access(p).then(
        () => true,
        () => false,
    );
const files = await walk(".");
const errors = [];

for (const file of files) {
    const text = (await readFile(file, "utf8"))
        .replace(/```[\s\S]*?```/g, "")
        .replace(/`[^`\n]*`/g, "");
    for (const [, raw] of text.matchAll(/\]\(([^)\s]+)[^)]*\)/g)) {
        if (/^([a-z]+:|#|\/)/i.test(raw)) continue; // 跳过外链、页内锚点和站点路由
        const target = decodeURI(raw.split(/[#?]/)[0]);
        if (!target) continue;
        const bases = [
            path.join(path.dirname(file), target),
            target,
            path.join("public", target),
        ];
        const candidates = bases.flatMap((b) => [
            b,
            `${b}.md`,
            b.replace(/\.html$/, ".md"),
            path.join(b, "index.md"),
        ]);
        if (!(await Promise.all(candidates.map(exists))).some(Boolean))
            errors.push(`${file}：链接失效 ${raw}`);
    }
}

if (errors.length) {
    console.error(errors.join("\n"));
    process.exit(1);
}
console.log(`内容校验通过：${files.length} 个 Markdown 文件的本地链接有效。`);
