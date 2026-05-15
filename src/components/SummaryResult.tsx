import { Paper, Table, TableBody, TableCell, TableContainer, TableRow } from "@mui/material";
import type { Scale } from "../data/scales";
import { getRiskLevel, parseScore, type RiskLevel } from "../utils/getRiskLevel";

type SummaryResultProps = {
  scores: Record<string, string>;
  scales: Scale[];
  onCopy: (text: string) => void;
};

type EvaluatedScale = {
  scale: Scale;
  level: RiskLevel;
};

function firstParagraph(text: string) {
  return text.split(/\n\s*\n/)[0].trim();
}

function getEvaluatedScales(scores: Record<string, string>, scales: Scale[]) {
  return scales.reduce<EvaluatedScale[] | null>((result, scale) => {
    if (result === null) return null;

    const score = parseScore(scores[scale.id] ?? "");
    if (score === null || Number.isNaN(score)) {
      return null;
    }

    return [...result, { scale, level: getRiskLevel(score, scale) }];
  }, []);
}

function buildConclusion(evaluatedScales: EvaluatedScale[]) {
  const elevatedScales = evaluatedScales.filter(({ level }) => level !== "noProblem");

  if (elevatedScales.length === 0) {
    return "Kết quả trắc nghiệm cho thấy em không gặp vấn đề nổi bật ở các thang đo đã nhập.";
  }

  return elevatedScales.map(({ scale, level }) => `- ${firstParagraph(scale.comments[level])}`).join("\n");
}

function buildRecommendations(evaluatedScales: EvaluatedScale[]) {
  const recommendations = evaluatedScales
    .filter(({ level }) => level !== "noProblem")
    .map(({ scale, level }) => scale.recommendations[level])
    .filter((value): value is string => Boolean(value));

  if (recommendations.length === 0) {
    return "Chưa có khuyến nghị bổ sung.";
  }

  return recommendations.join("\n\n");
}

export default function SummaryResult({ scores, scales, onCopy }: SummaryResultProps) {
  const evaluatedScales = getEvaluatedScales(scores, scales);

  if (!evaluatedScales) {
    return null;
  }

  const conclusion = buildConclusion(evaluatedScales);
  const recommendations = buildRecommendations(evaluatedScales);

  return (
    <TableContainer component={Paper} variant="outlined" className="summary-table-container">
      <Table aria-label="Kết luận và khuyến nghị tổng hợp">
        <TableBody>
          <TableRow>
            <TableCell component="th" scope="row" className="summary-label">
              Kết luận:
            </TableCell>
            <TableCell className="summary-content copyable-cell" onDoubleClick={() => onCopy(conclusion)}>
              {conclusion}
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell component="th" scope="row" className="summary-label">
              Khuyến nghị
            </TableCell>
            <TableCell className="summary-content copyable-cell" onDoubleClick={() => onCopy(recommendations)}>
              {recommendations}
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </TableContainer>
  );
}
