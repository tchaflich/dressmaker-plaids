import { expect, test, describe } from "vitest";
import { nameToId } from "./nameToId";

describe("nameToId", () => {
  test("empty string remains unchanged", () => {
    expect(nameToId("")).toEqual("");
  });
  test("converts spaces to dashes", () => {
    expect(nameToId("little teapot")).toEqual("little-teapot");
  });
  test("removes punctuation", () => {
    expect(nameToId("#hashtag's!!?!@#$%^&*()_")).toEqual("hashtags");
  });
  test("converts everything to lowercase", () => {
    expect(nameToId("sPonGe BoB CAsE")).toEqual("sponge-bob-case");
  });
  test("whitespace around hyphens is removed (foo - bar) -> (foo-bar)", () => {
    expect(nameToId("teapot - little, stout")).toEqual("teapot-little-stout");
  });
});
