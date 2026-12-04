import { getTableConfig } from "drizzle-orm/pg-core";
import { describe, expect, it } from "vitest";
import { supports } from "../src/db/schema.js";

describe("schéma", () => {
  it("déclare la table des supports de stockage (EX-TRA-06)", () => {
    const { name, columns } = getTableConfig(supports);
    expect(name).toBe("supports");
    expect(columns.map((c) => c.name)).toEqual(["id", "label"]);
  });
});
