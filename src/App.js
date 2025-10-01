

import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Container,
  Card,
  CardContent,
  TextField,
  Button,
  Table,
  TableBody,
  TableCell,
  TableRow,
  Paper,
  Fade,
  Box,
} from "@mui/material";

function App() {
  const [amount, setAmount] = useState("");
  const [result, setResult] = useState({});
  const [showResult, setShowResult] = useState(false);

  const countCurrency = () => {
    let amt = parseInt(amount);
    if (isNaN(amt) || amt <= 0) {
      alert("Please enter a valid positive amount.");
      return;
    }

    let notes = [2000, 500, 200, 100, 50, 20, 10, 5, 2, 1];
    let noteCounter = {};

    for (let i = 0; i < notes.length; i++) {
      if (amt >= notes[i]) {
        noteCounter[notes[i]] = Math.floor(amt / notes[i]);
        amt = amt % notes[i];
      }
    }
    setResult(noteCounter);
    setShowResult(true);
  };

  return (
    <Box sx={{ flexGrow: 1 }}>
      {/* Gradient AppBar */}
      <AppBar
        position="static"
        sx={{
          background: "linear-gradient(90deg, #4a5568, #2b6cb0)",
          boxShadow: 3,
        }}
      >
        <Toolbar>
          <Typography
            variant="h5"
            component="div"
            sx={{ flexGrow: 1, fontWeight: "bold" }}
          >
            💰 Currency Counter
          </Typography>
        </Toolbar>
      </AppBar>

      {/* Main Content */}
      <Container
        maxWidth="sm"
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "80vh",
        }}
      >
        <Card
          sx={{
            width: "100%",
            borderRadius: 3,
            boxShadow: 5,
          }}
        >
          <CardContent sx={{ textAlign: "center", p: 4 }}>
            {/* Input Section */}
            <Paper
              elevation={2}
              sx={{
                p: 3,
                mb: 3,
                borderRadius: 3,
                backgroundColor: "#f5f5f5",
              }}
            >
              <TextField
                label="Enter Amount"
                type="number"
                variant="outlined"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                sx={{ width: "70%", mb: 2 }}
              />
              <br />
              <Button
                variant="contained"
                onClick={countCurrency}
                sx={{
                  backgroundColor: "#4a5568",
                  "&:hover": { backgroundColor: "#2d3748" },
                  px: 5,
                  py: 1.2,
                  borderRadius: 2,
                  fontWeight: "bold",
                  textTransform: "none",
                }}
              >
                Count
              </Button>
            </Paper>

            {/* Result Section with Animation */}
            <Fade in={showResult} timeout={600}>
              <Box>
                <Typography
                  variant="h6"
                  sx={{ mt: 2, mb: 2, fontWeight: "600", color: "#2b6cb0" }}
                >
                  Breakdown
                </Typography>

                {Object.keys(result).length === 0 ? (
                  <Typography variant="body2" color="text.secondary">
                    No result yet
                  </Typography>
                ) : (
                  <Table
                    component={Paper}
                    sx={{ borderRadius: 2, overflow: "hidden" }}
                  >
                    <TableBody>
                      {Object.entries(result).map(([note, count], index) => (
                        <TableRow
                          key={note}
                          sx={{
                            backgroundColor:
                              index % 2 === 0 ? "#edf2f7" : "#ffffff",
                          }}
                        >
                          <TableCell
                            sx={{ fontWeight: "bold", color: "#1a202c" }}
                          >
                            ₹{note}
                          </TableCell>
                          <TableCell sx={{ textAlign: "right" }}>
                            {count}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </Box>
            </Fade>
          </CardContent>
        </Card>
      </Container>

      {/* Footer */}
      <Box
        sx={{
          textAlign: "center",
          py: 2,
          color: "gray",
          fontSize: "0.9rem",
        }}
      >
        Designed by Jatin Patil ✨
      </Box>
    </Box>
  );
}

export default App;



