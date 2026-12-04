import { mkdir, readFile, stat, writeFile } from "node:fs/promises";
import path from "node:path";

/** Un support est un lieu de stockage identifié ; les fichiers y sont désignés par un chemin relatif (EX-TRA-06). */
export interface FileStorage {
  ping(): Promise<boolean>;
  write(supportId: string, relativePath: string, data: Uint8Array): Promise<void>;
  read(supportId: string, relativePath: string): Promise<Uint8Array>;
}

export class LocalStorage implements FileStorage {
  constructor(private readonly roots: Record<string, string>) {}

  private resolve(supportId: string, relativePath: string): string {
    const root = this.roots[supportId];
    if (root === undefined) throw new Error(`Support inconnu : ${supportId}`);
    if (path.isAbsolute(relativePath)) throw new Error("Chemin absolu refusé");
    const full = path.resolve(root, relativePath);
    if (full !== root && !full.startsWith(path.resolve(root) + path.sep)) throw new Error("Chemin hors du support refusé");
    return full;
  }

  async ping(): Promise<boolean> {
    try {
      const results = await Promise.all(Object.values(this.roots).map((root) => stat(root)));
      return results.every((s) => s.isDirectory());
    } catch {
      return false;
    }
  }

  async write(supportId: string, relativePath: string, data: Uint8Array): Promise<void> {
    const full = this.resolve(supportId, relativePath);
    await mkdir(path.dirname(full), { recursive: true });
    await writeFile(full, data);
  }

  async read(supportId: string, relativePath: string): Promise<Uint8Array> {
    return readFile(this.resolve(supportId, relativePath));
  }
}
