import { describe, it, expect } from "vitest";

function containsEnglish(text) {
  return text.toLowerCase().includes("english");
}

describe("containsEnglish", () => {
  it("detecta la palabra English correctamente", () => {
    expect(containsEnglish("abcEnglishdef")).toBe(true);
    expect(containsEnglish("abcnEglishsef")).toBe(false);
    expect(containsEnglish("eNglisH")).toBe(true);
    expect(containsEnglish("hola")).toBe(false);
  });
});