import {
  Chip,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
} from "@mui/material";
import { SCALES } from "../data/scales";
import { getRiskLevel, getRiskLevelLabel, parseScore, type RiskLevel } from "../utils/getRiskLevel";

type ScaleResultTableProps = {
  scores: Record<string, string>;
  onScoreChange: (scaleId: string, value: string) => void;
  onCopy: (text: string) => void;
};

const chipColorByLevel: Record<RiskLevel, "success" | "warning" | "error"> = {
  noProblem: "success",
  risk: "warning",
  expert: "error",
};

export default function ScaleResultTable({ scores, onScoreChange, onCopy }: ScaleResultTableProps) {
  return (
    <TableContainer component={Paper} variant="outlined" className="result-table-container">
      <Table stickyHeader aria-label="Bảng diễn giải kết quả thang đo khó khăn tâm lý">
        <TableHead>
          <TableRow>
            <TableCell className="col-index">STT</TableCell>
            <TableCell className="col-scale">Tiểu thang đo</TableCell>
            <TableCell className="col-score">Điểm</TableCell>
            <TableCell className="col-level">Phân mức</TableCell>
            <TableCell className="col-comment">Nhận xét</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {SCALES.map((scale, index) => {
            const rawScore = scores[scale.id] ?? "";
            const score = parseScore(rawScore);
            const hasInvalidScore = Number.isNaN(score);
            const hasNoScore = score === null;
            const level = !hasInvalidScore && !hasNoScore ? getRiskLevel(score, scale) : null;
            const levelText = level ? getRiskLevelLabel(level) : hasInvalidScore ? "Điểm không hợp lệ" : "Chưa có dữ liệu";
            const commentText = level
              ? scale.comments[level]
              : hasInvalidScore
                ? "Điểm không hợp lệ"
                : "Nhập điểm để xem nhận xét";

            return (
              <TableRow key={scale.id} hover>
                <TableCell className="col-index">{index + 1}</TableCell>
                <TableCell className="col-scale">{scale.name}</TableCell>
                <TableCell className="col-score">
                  <TextField
                    type="number"
                    value={rawScore}
                    onChange={(event) => onScoreChange(scale.id, event.target.value)}
                    inputProps={{ min: 0, step: "any", "aria-label": `Nhập điểm ${scale.name}` }}
                    size="small"
                    error={hasInvalidScore}
                    helperText={hasInvalidScore ? "Điểm không hợp lệ" : " "}
                    fullWidth
                  />
                </TableCell>
                <TableCell className="col-level copyable-cell" onDoubleClick={() => onCopy(levelText)}>
                  {level ? (
                    <Chip
                      label={levelText}
                      color={chipColorByLevel[level]}
                      size="small"
                      className="level-chip copyable-chip"
                      onDoubleClick={() => onCopy(levelText)}
                    />
                  ) : hasInvalidScore ? (
                    <Chip
                      label={levelText}
                      color="error"
                      size="small"
                      className="level-chip copyable-chip"
                      onDoubleClick={() => onCopy(levelText)}
                    />
                  ) : (
                    levelText
                  )}
                </TableCell>
                <TableCell className="col-comment comment-cell copyable-cell" onDoubleClick={() => onCopy(commentText)}>
                  {commentText}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
