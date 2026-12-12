
import { describe, expect, test } from "bun:test";
import { buildApp } from "./app";

describe("Health API", () => {
  test("should return healthy status", async () => {
    const app = buildApp();

    const response = await app.inject({
      method: "GET",
      url: "/health",
    });

    expect(response.statusCode).toBe(200);

    expect(response.json()).toEqual({
      status: "ok",
      service: "dependabot-lab",
    });

    await app.close();
  });
});
