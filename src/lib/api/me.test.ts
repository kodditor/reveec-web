import { describe, expect, it } from "vitest";
import { fetchMe } from "@/lib/api/client";
import { MeSchema } from "@/lib/api/schemas";
import { mockMe } from "@/lib/mock/data";

describe("GET /api/v1/me", () => {
  it("parses the shared contract shape", () => {
    expect(MeSchema.parse(mockMe)).toEqual(mockMe);
  });

  it("returns mockMe in mock mode", async () => {
    await expect(fetchMe()).resolves.toEqual(mockMe);
  });
});
