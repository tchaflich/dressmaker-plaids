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
    expect(nameToId("asdfASDFasdfAsDf")).toEqual("asdfasdfasdfasdf");
  });
  test("converts non-ascii characters but locale sensitive-ish", () => {
    expect(nameToId("Émil's plaid")).toEqual("emils-plaid");
  });
});
