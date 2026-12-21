import { describe, expect, test } from "vitest";
import { FabricTable } from "./FabricTable";

describe("FabricTable", () => {
  describe("formatUnlockLevel", () => {
    test("formats Unknown ranks I-V", () => {
      expect(FabricTable.formatUnlockLevel(0)).toBe("Unknown I");
      expect(FabricTable.formatUnlockLevel(1)).toBe("Unknown II");
      expect(FabricTable.formatUnlockLevel(2)).toBe("Unknown III");
      expect(FabricTable.formatUnlockLevel(3)).toBe("Unknown IV");
      expect(FabricTable.formatUnlockLevel(4)).toBe("Unknown V");
    });
    test("formats Novice ranks I-V", () => {
      expect(FabricTable.formatUnlockLevel(5)).toBe("Novice I");
      expect(FabricTable.formatUnlockLevel(6)).toBe("Novice II");
      expect(FabricTable.formatUnlockLevel(7)).toBe("Novice III");
      expect(FabricTable.formatUnlockLevel(8)).toBe("Novice IV");
      expect(FabricTable.formatUnlockLevel(9)).toBe("Novice V");
    });
    test("formats Master ranks I-V", () => {
      expect(FabricTable.formatUnlockLevel(45)).toBe("Master I");
      expect(FabricTable.formatUnlockLevel(46)).toBe("Master II");
      expect(FabricTable.formatUnlockLevel(47)).toBe("Master III");
      expect(FabricTable.formatUnlockLevel(48)).toBe("Master IV");
      expect(FabricTable.formatUnlockLevel(49)).toBe("Master V");
    });
    test("formats Grandmaster rank", () => {
      expect(FabricTable.formatUnlockLevel(50)).toBe("Grandmaster");
    });
  });
  describe("getBBCodeTable", () => {
    test("empty table", () => {
      const table = new FabricTable();
      expect(table.getBBCodeTable()).toBe(
        "[table][tr][th]Fabric[/th][th]Type[/th][th]Unlock Lv[/th][th]Cost[/th][/tr][/table]",
      );
    });
    test("with fabrics", () => {
      const table = new FabricTable();
      table.addFabric("color", {
        name: "Fake Cotton",
        unlockLevel: 0,
        cost: 20,
      });
      table.addFabric("plaid", {
        name: "Fake Plaid Wool",
        unlockLevel: 2,
        cost: 40,
      });
      expect(table.getBBCodeTable()).toBe(
        "[table][tr][th]Fabric[/th][th]Type[/th][th]Unlock Lv[/th][th]Cost[/th][/tr][tr][td]Fake Cotton[/td][td]Plain color[/td][td]Unknown I[/td][td]20[/td][/tr][tr][td]Fake Plaid Wool[/td][td]Patterned[/td][td]Unknown III[/td][td]40[/td][/tr][/table]",
      );
    });
  });
});
