import { describe, expect, it } from "vitest";

import { formatProfileUrl } from "../formatProfileUrl";

describe("formatProfileUrl", () => {
  it.each([
    ["https://www.linkedin.com/in/dmitryonischenko", "linkedin.com/in/dmitryonischenko"],
    ["https://github.com/coder801", "github.com/coder801"],
    ["http://www.facebook.com/dmitry.onischenko.39/", "facebook.com/dmitry.onischenko.39"],
    ["github.com/coder801", "github.com/coder801"],
  ])("%s -> %s", (link, expected) => {
    expect(formatProfileUrl(link)).toBe(expected);
  });
});
