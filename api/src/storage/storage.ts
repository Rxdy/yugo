import { mkdir, readFile, realpath, stat, writeFile } from "node:fs/promises";
import path from "node:path";

/** Un support est un lieu de stockage identifié ; les fichiers y sont désignés par un chemin relatif (EX-TRA-06). */
export interface FileStorage {
  ping(): Promise<boolean>;
  write(supportId: string, relativePath: string, data: Uint8Array): Promise<void>;
  read(supportId: string, relativePath: string): Promise<Uint8Array>;
}

function dedans(parent: string, enfant: string): boolean {
  return enfant === parent || enfant.startsWith(parent + path.sep);
}

export class LocalStorage implements FileStorage {
  private readonly roots: Record<string, string>;

  constructor(roots: Record<string, string>) {
    this.roots = Object.fromEntries(Object.entries(roots).map(([id, root]) => [id, path.resolve(root)]));
  }

  /** Refuse un chemin qui sort du support, y compris par un lien symbolique. */
  private async resolve(supportId: string, relativePath: string): Promise<string> {
    const root = this.roots[supportId];
    if (root === undefined) throw new Error(`Support inconnu : ${supportId}`);
    if (path.isAbsolute(relativePath)) throw new Error("Chemin absolu refusé");
    const full = path.resolve(root, relativePath);
    if (!dedans(root, full)) throw new Error("Chemin hors du support refusé");
    const realRoot = await ancetreReel(root);
    if (!dedans(realRoot, await ancetreReel(full))) throw new Error("Chemin hors du support refusé");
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
    const full = await this.resolve(supportId, relativePath);
    await mkdir(path.dirname(full), { recursive: true });
    await writeFile(full, data);
  }

  async read(supportId: string, relativePath: string): Promise<Uint8Array> {
    return readFile(await this.resolve(supportId, relativePath));
  }
}

/** Chemin réel du plus proche ancêtre existant (les liens symboliques sont résolus). */
async function ancetreReel(full: string): Promise<string> {
  let courant = full;
  for (;;) {
    try {
      return await realpath(courant);
    } catch {
      courant = path.dirname(courant);
    }
  }
}
