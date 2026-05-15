import { useEffect, useMemo, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Container,
  CssBaseline,
  Snackbar,
  Stack,
  ThemeProvider,
  Typography,
  createTheme,
} from "@mui/material";
import PrintIcon from "@mui/icons-material/Print";
import RestartAltIcon from "@mui/icons-material/RestartAlt";
import ScaleResultTable from "./components/ScaleResultTable";
import SummaryResult from "./components/SummaryResult";
import { SCALES } from "./data/scales";

const STORAGE_KEY = "psychological-scale-scores";

function readStoredScores() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) return {};

    const parsed = JSON.parse(stored);
    if (!parsed || typeof parsed !== "object") return {};

    return SCALES.reduce<Record<string, string>>((result, scale) => {
      const value = (parsed as Record<string, unknown>)[scale.id];
      if (typeof value === "string") {
        result[scale.id] = value;
      }
      return result;
    }, {});
  } catch {
    return {};
  }
}

export default function App() {
  const [scores, setScores] = useState<Record<string, string>>(() => readStoredScores());
  const [copyMessage, setCopyMessage] = useState("");

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          background: {
            default: "#f6f7f9",
          },
        },
        typography: {
          fontFamily: "'Inter', 'Roboto', 'Arial', sans-serif",
        },
      }),
    [],
  );

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(scores));
  }, [scores]);

  function handleScoreChange(scaleId: string, value: string) {
    setScores((currentScores) => ({
      ...currentScores,
      [scaleId]: value,
    }));
  }

  function handleReset() {
    setScores({});
    window.localStorage.removeItem(STORAGE_KEY);
  }

  async function handleCopy(text: string) {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const textArea = document.createElement("textarea");
        textArea.value = text;
        textArea.style.position = "fixed";
        textArea.style.opacity = "0";
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand("copy");
        document.body.removeChild(textArea);
      }
      setCopyMessage("Đã sao chép nội dung");
    } catch {
      setCopyMessage("Không thể sao chép nội dung");
    }
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box component="main" className="app-shell">
        <Container maxWidth="xl">
          <Stack spacing={3}>
            <Box className="page-header">
              <Box>
                <Typography variant="h4" component="h1" fontWeight={700} gutterBottom>
                  Công cụ diễn giải kết quả thang đo khó khăn tâm lý
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  Kết quả chỉ mang tính tham khảo, không thay thế tư vấn hoặc thăm khám chuyên môn.
                </Typography>
              </Box>
              <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} className="toolbar">
                <Button variant="outlined" color="inherit" startIcon={<RestartAltIcon />} onClick={handleReset}>
                  Xóa dữ liệu
                </Button>
                <Button variant="contained" startIcon={<PrintIcon />} onClick={() => window.print()}>
                  In kết quả
                </Button>
              </Stack>
            </Box>
            <ScaleResultTable scores={scores} onScoreChange={handleScoreChange} onCopy={handleCopy} />
            <SummaryResult scores={scores} scales={SCALES} onCopy={handleCopy} />
          </Stack>
        </Container>
      </Box>
      <Snackbar
        open={Boolean(copyMessage)}
        autoHideDuration={1800}
        onClose={() => setCopyMessage("")}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert severity={copyMessage.startsWith("Không") ? "error" : "success"} variant="filled">
          {copyMessage}
        </Alert>
      </Snackbar>
    </ThemeProvider>
  );
}
