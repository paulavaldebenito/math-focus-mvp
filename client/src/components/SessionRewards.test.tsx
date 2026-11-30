import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { SessionRewards } from "./SessionRewards.js";
import { companionByKey } from "../lib/companions.js";

const base = {
  companion: "capi",
  mascotName: null,
  interests: [],
  rank: 1,
  starsIntoRank: 0,
  starsToNextRank: 10,
  streak: 0,
};

describe("SessionRewards", () => {
  it("anuncia la misión y el regalo que la práctica acaba de desbloquear", () => {
    render(
      <SessionRewards
        lang="es"
        startingSummary={{ ...base, totalStars: 2, starsToday: 4 }}
        summary={{ ...base, totalStars: 3, starsToday: 5 }}
        companion={companionByKey("capi")}
        mascotName={null}
      />,
    );
    expect(screen.getByRole("status")).toHaveTextContent("1 de 5");
  });

  it("no repite una misión que ya estaba cumplida ni un regalo antiguo", () => {
    const { container } = render(
      <SessionRewards
        lang="es"
        startingSummary={{ ...base, totalStars: 3, starsToday: 5 }}
        summary={{ ...base, totalStars: 4, starsToday: 7 }}
        companion={companionByKey("capi")}
        mascotName={null}
      />,
    );
    expect(container).toBeEmptyDOMElement();
  });
});
