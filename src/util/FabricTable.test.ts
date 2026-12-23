import { describe, expect, test } from "vitest";
import { FabricTable } from "./FabricTable";
import { PatternType } from "../fabricsReference";

describe("FabricTable", () => {
  describe("formatUnlockLevel", () => {
    test("formats Unknown ranks I-V", () => {
      expect(FabricTable.formatUnlockLevel(0)).toBe("Lv 0: Unknown I");
      expect(FabricTable.formatUnlockLevel(1)).toBe("Lv 1: Unknown II");
      expect(FabricTable.formatUnlockLevel(2)).toBe("Lv 2: Unknown III");
      expect(FabricTable.formatUnlockLevel(3)).toBe("Lv 3: Unknown IV");
      expect(FabricTable.formatUnlockLevel(4)).toBe("Lv 4: Unknown V");
    });
    test("formats Novice ranks I-V", () => {
      expect(FabricTable.formatUnlockLevel(5)).toBe("Lv 5: Novice I");
      expect(FabricTable.formatUnlockLevel(6)).toBe("Lv 6: Novice II");
      expect(FabricTable.formatUnlockLevel(7)).toBe("Lv 7: Novice III");
      expect(FabricTable.formatUnlockLevel(8)).toBe("Lv 8: Novice IV");
      expect(FabricTable.formatUnlockLevel(9)).toBe("Lv 9: Novice V");
    });
    test("formats Master ranks I-V", () => {
      expect(FabricTable.formatUnlockLevel(45)).toBe("Lv 45: Master I");
      expect(FabricTable.formatUnlockLevel(46)).toBe("Lv 46: Master II");
      expect(FabricTable.formatUnlockLevel(47)).toBe("Lv 47: Master III");
      expect(FabricTable.formatUnlockLevel(48)).toBe("Lv 48: Master IV");
      expect(FabricTable.formatUnlockLevel(49)).toBe("Lv 49: Master V");
    });
    test("formats Grandmaster rank", () => {
      expect(FabricTable.formatUnlockLevel(50)).toBe("Lv 50: Grandmaster");
    });
  });
  describe("getBBCodeTable", () => {
    test("empty table", () => {
      const table = new FabricTable();
      expect(table.getBBCodeTable()).toMatchInlineSnapshot(
        `"[table][tr][th]Fabric[/th][th]Type[/th][th]Unlock Lv[/th][th]Cost[/th][th]Tags[/th][th]Styles Expanded Tags[/th][/tr][/table]"`,
      );
    });
    test("with fabrics", () => {
      const table = new FabricTable();
      table.addFabric(PatternType.Solid, {
        name: "Fake Cotton",
        unlockLevel: 0,
        cost: 20,
        tagWeights: [],
      });
      table.addFabric(PatternType.Plaid, {
        name: "Fake Plaid Wool",
        unlockLevel: 2,
        cost: 40,
        tagWeights: [],
      });
      expect(table.getBBCodeTable()).toMatchInlineSnapshot(
        `"[table][tr][th]Fabric[/th][th]Type[/th][th]Unlock Lv[/th][th]Cost[/th][th]Tags[/th][th]Styles Expanded Tags[/th][/tr][tr][td]Fake Cotton[/td][td]Coordinating Color[/td][td]Lv 0: Unknown I[/td][td]20[/td][td](none)[/td][td](none)[/td][/tr][tr][td]Fake Plaid Wool[/td][td]Patterned[/td][td]Lv 2: Unknown III[/td][td]40[/td][td](none)[/td][td](none)[/td][/tr][/table]"`,
      );
    });
    test("sorts fabric: unlockLevel, type, name", () => {
      const table = new FabricTable();
      table.addFabric(PatternType.Plaid, {
        name: "BCD Tartan",
        cost: 0,
        unlockLevel: 5,
        tagWeights: [],
      });
      table.addFabric(PatternType.Plaid, {
        name: "ABC Plaid",
        cost: 0,
        unlockLevel: 5,
        tagWeights: [],
      });
      table.addFabric(PatternType.Plaid, {
        name: "ZZZ Plaid",
        cost: 0,
        unlockLevel: 2,
        tagWeights: [],
      });
      table.addFabric(PatternType.Solid, {
        name: "Blue",
        cost: 0,
        unlockLevel: 2,
        tagWeights: [],
      });
      table.addFabric(PatternType.Solid, {
        name: "Red",
        cost: 0,
        unlockLevel: 2,
        tagWeights: [],
      });
      table.addFabric(PatternType.Solid, {
        name: "Green",
        cost: 0,
        unlockLevel: 1,
        tagWeights: [],
      });
      expect(table.getBBCodeTable()).toMatchInlineSnapshot(
        `"[table][tr][th]Fabric[/th][th]Type[/th][th]Unlock Lv[/th][th]Cost[/th][th]Tags[/th][th]Styles Expanded Tags[/th][/tr][tr][td]Green[/td][td]Coordinating Color[/td][td]Lv 1: Unknown II[/td][td]0[/td][td](none)[/td][td](none)[/td][/tr][tr][td]ZZZ Plaid[/td][td]Patterned[/td][td]Lv 2: Unknown III[/td][td]0[/td][td](none)[/td][td](none)[/td][/tr][tr][td]Blue[/td][td]Coordinating Color[/td][td]Lv 2: Unknown III[/td][td]0[/td][td](none)[/td][td](none)[/td][/tr][tr][td]Red[/td][td]Coordinating Color[/td][td]Lv 2: Unknown III[/td][td]0[/td][td](none)[/td][td](none)[/td][/tr][tr][td]ABC Plaid[/td][td]Patterned[/td][td]Lv 5: Novice I[/td][td]0[/td][td](none)[/td][td](none)[/td][/tr][tr][td]BCD Tartan[/td][td]Patterned[/td][td]Lv 5: Novice I[/td][td]0[/td][td](none)[/td][td](none)[/td][/tr][/table]"`,
      );
    });
  });
});
