import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { experimental_getFontFileURL } from "astro:assets";

// 构建时先读 Astro 的本地字体缓存；读不到再走 URL。
// 本地 macOS 构建时 fetch 临时服务器 http://[::]:端口 取回的不是字体文件，satori 解析会报
// “Offset is outside the bounds of the DataView”（12/9 查）。
export async function loadFontData(fontPath: string, base: URL): Promise<ArrayBuffer> {
  const name = fontPath.split("/").pop();
  if (name) {
    try {
      const buf = await readFile(join(process.cwd(), "node_modules/.astro/fonts", name));
      return buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength) as ArrayBuffer;
    } catch {
      // 缓存里没有，往下走 URL
    }
  }
  const res = await fetch(experimental_getFontFileURL(fontPath, base));
  return res.arrayBuffer();
}
