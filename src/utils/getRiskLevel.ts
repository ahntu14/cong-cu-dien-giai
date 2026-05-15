import type { Scale } from "../data/scales";

export type RiskLevel = "noProblem" | "risk" | "expert";

export function getRiskLevel(score: number, scale: Scale): RiskLevel {
  if (score <= scale.noProblemMax) {
    return "noProblem";
  }

  if (score >= scale.expertMin) {
    return "expert";
  }

  return "risk";
}

export function getRiskLevelLabel(level: RiskLevel): string {
  if (level === "noProblem") return "Không gặp vấn đề";
  if (level === "risk") return "Nguy cơ";
  return "Nên gặp chuyên gia";
}

export function parseScore(value: string) {
  if (value.trim() === "") {
    return null;
  }

  const score = Number(value);
  if (!Number.isFinite(score) || score < 0) {
    return Number.NaN;
  }

  return score;
}
