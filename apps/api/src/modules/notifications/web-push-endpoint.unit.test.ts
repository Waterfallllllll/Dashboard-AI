import { describe, expect, it } from "vitest";

import { isPublicPushEndpoint } from "./web-push-sender.js";

describe("адрес подписки Chrome", () => {
  it("принимает шлюз FCM и отклоняет локальный IPv6", () => {
    expect(isPublicPushEndpoint("https://fcm.googleapis.com/fcm/send/device")).toBe(true);
    expect(isPublicPushEndpoint("https://fcm.googleapis.com/wp/device")).toBe(true);
    expect(isPublicPushEndpoint("https://[fc00::1]/push")).toBe(false);
    expect(isPublicPushEndpoint("https://[fd12:3456::1]/push")).toBe(false);
    expect(isPublicPushEndpoint("https://[fe80::1]/push")).toBe(false);
  });
});
