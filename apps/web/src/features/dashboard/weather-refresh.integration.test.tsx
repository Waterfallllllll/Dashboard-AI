import { dashboardSchema } from "@dashboard/contracts";
import { screen, waitFor, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithUser } from "@/test/render";

import { DashboardBoard } from "./components/dashboard-board";
import { sampleDashboardBody } from "./model/sample-dashboard";

const readyDashboard = dashboardSchema.parse(sampleDashboardBody);

describe("обновление погоды", () => {
  it("оставляет одну кнопку и запрашивает прогноз заново", async () => {
    const current = readyDashboard.weather;

    if (current.status !== "ready") {
      throw new Error("В образце нет готового прогноза");
    }

    const staleWeather = {
      status: "stale" as const,
      updatedAt: current.updatedAt,
      weather: current.weather
    };

    const loadWeather = vi.fn(async () => ({
      status: "ready" as const,
      updatedAt: "2026-11-24T12:00:00.000Z",
      weather: { ...current.weather, temperature: -2 }
    }));
    const { user } = renderWithUser(
      <DashboardBoard
        loadDay={async () => ({
          status: "ready",
          dashboard: { ...readyDashboard, weather: staleWeather }
        })}
        loadWeather={loadWeather}
      />
    );

    const weather = await screen.findByRole("article", { name: "Погода" });

    expect(within(weather).getAllByText("Данные могут быть устаревшими").length).toBeGreaterThan(0);
    expect(
      within(weather).getAllByRole("button", { name: "Обновить виджет «Погода»" })
    ).toHaveLength(1);

    await user.click(within(weather).getByRole("button", { name: "Действия виджета «Погода»" }));
    expect(screen.queryByRole("menuitem", { name: "Обновить" })).not.toBeInTheDocument();
    await user.click(within(weather).getByRole("button", { name: "Обновить виджет «Погода»" }));

    await waitFor(() => {
      expect(loadWeather).toHaveBeenCalledOnce();
    });
    expect(await within(weather).findByText("-2°")).toBeInTheDocument();
    expect(within(weather).queryAllByText("Данные могут быть устаревшими")).toHaveLength(0);
  });
});
