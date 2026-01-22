import { useState } from "react";
import { Link } from "wouter";
import { Layout } from "../../components/layout/Layout";

type Piece = string | null;
type Board = Piece[][];

const initialBoard: Board = [
  ["♜", "♞", "♝", "♛", "♚", "♝", "♞", "♜"],
  ["♟", "♟", "♟", "♟", "♟", "♟", "♟", "♟"],
  [null, null, null, null, null, null, null, null],
  [null, null, null, null, null, null, null, null],
  [null, null, null, null, null, null, null, null],
  [null, null, null, null, null, null, null, null],
  ["♙", "♙", "♙", "♙", "♙", "♙", "♙", "♙"],
  ["♖", "♘", "♗", "♕", "♔", "♗", "♘", "♖"],
];

const isWhitePiece = (piece: string) => ["♙", "♖", "♘", "♗", "♕", "♔"].includes(piece);
const isBlackPiece = (piece: string) => ["♟", "♜", "♞", "♝", "♛", "♚"].includes(piece);

function PlayChess() {
  const [board, setBoard] = useState<Board>(initialBoard.map((row) => [...row]));
  const [selectedSquare, setSelectedSquare] = useState<[number, number] | null>(null);
  const [isWhiteTurn, setIsWhiteTurn] = useState(true);
  const [gameOver, setGameOver] = useState(false);
  const [winner, setWinner] = useState<string | null>(null);
  const [capturedWhite, setCapturedWhite] = useState<string[]>([]);
  const [capturedBlack, setCapturedBlack] = useState<string[]>([]);

  const handleSquareClick = (row: number, col: number) => {
    if (gameOver) return;

    const piece = board[row][col];

    if (selectedSquare) {
      const [fromRow, fromCol] = selectedSquare;
      const movingPiece = board[fromRow][fromCol];

      // Check if clicking on same square
      if (fromRow === row && fromCol === col) {
        setSelectedSquare(null);
        return;
      }

      // Check if clicking on own piece
      if (piece) {
        const isOwnPiece = isWhiteTurn
          ? isWhitePiece(piece)
          : isBlackPiece(piece);
        if (isOwnPiece) {
          setSelectedSquare([row, col]);
          return;
        }
      }

      // Make move
      if (movingPiece) {
        const newBoard = board.map((r) => [...r]);
        
        // Capture piece
        if (piece) {
          if (isWhitePiece(piece)) {
            setCapturedWhite([...capturedWhite, piece]);
          } else {
            setCapturedBlack([...capturedBlack, piece]);
          }
          
          // Check for king capture
          if (piece === "♔" || piece === "♚") {
            setGameOver(true);
            setWinner(isWhiteTurn ? "Brancas" : "Pretas");
          }
        }

        newBoard[row][col] = movingPiece;
        newBoard[fromRow][fromCol] = null;
        setBoard(newBoard);
        setIsWhiteTurn(!isWhiteTurn);
        setSelectedSquare(null);

        // Simple AI move for black
        if (!gameOver && isWhiteTurn) {
          setTimeout(() => makeAIMove(newBoard), 500);
        }
      }
    } else {
      // Select piece
      if (piece) {
        const isOwnPiece = isWhiteTurn
          ? isWhitePiece(piece)
          : isBlackPiece(piece);
        if (isOwnPiece) {
          setSelectedSquare([row, col]);
        }
      }
    }
  };

  const makeAIMove = (currentBoard: Board) => {
    const blackPieces: [number, number][] = [];
    currentBoard.forEach((row, r) => {
      row.forEach((piece, c) => {
        if (piece && isBlackPiece(piece)) {
          blackPieces.push([r, c]);
        }
      });
    });

    // Simple random move
    const shuffled = blackPieces.sort(() => Math.random() - 0.5);
    for (const [r, c] of shuffled) {
      const piece = currentBoard[r][c];
      if (!piece) continue;

      // Try random moves
      const possibleMoves: [number, number][] = [];
      for (let nr = 0; nr < 8; nr++) {
        for (let nc = 0; nc < 8; nc++) {
          const target = currentBoard[nr][nc];
          if (!target || isWhitePiece(target)) {
            // Basic pawn move
            if (piece === "♟" && nc === c && nr === r + 1 && !target) {
              possibleMoves.push([nr, nc]);
            }
            // Other pieces - simple random
            else if (piece !== "♟") {
              possibleMoves.push([nr, nc]);
            }
          }
        }
      }

      if (possibleMoves.length > 0) {
        const [toR, toC] = possibleMoves[Math.floor(Math.random() * possibleMoves.length)];
        const newBoard = currentBoard.map((row) => [...row]);
        const captured = newBoard[toR][toC];
        
        if (captured) {
          if (isWhitePiece(captured)) {
            setCapturedWhite((prev) => [...prev, captured]);
          }
          if (captured === "♔") {
            setGameOver(true);
            setWinner("Pretas");
          }
        }

        newBoard[toR][toC] = piece;
        newBoard[r][c] = null;
        setBoard(newBoard);
        setIsWhiteTurn(true);
        return;
      }
    }
  };

  const resetGame = () => {
    setBoard(initialBoard.map((row) => [...row]));
    setSelectedSquare(null);
    setIsWhiteTurn(true);
    setGameOver(false);
    setWinner(null);
    setCapturedWhite([]);
    setCapturedBlack([]);
  };

  return (
    <Layout>
      <section className="py-12 px-4 min-h-[80vh]">
        <div className="max-w-2xl mx-auto">
          <Link href="/games" className="flex items-center gap-2 text-[#8B5CF6] hover:text-[#A78BFA] font-[Exo_2] mb-6">
            ← Voltar aos Jogos
          </Link>

          <div className="glass rounded-2xl p-6 md:p-8 border border-[#8B5CF6]/20">
            <h1 className="text-3xl font-bold font-[Orbitron] gradient-text mb-2 text-center">Xadrez Galáctico</h1>
            <p className="text-gray-400 font-[Exo_2] mb-6 text-center">
              {gameOver ? `Fim de jogo! ${winner} vencem!` : `Vez das ${isWhiteTurn ? "Brancas" : "Pretas (IA)"}`}
            </p>

            {/* Captured pieces */}
            <div className="flex justify-between mb-4 text-2xl">
              <div className="flex gap-1">{capturedBlack.map((p, i) => <span key={i}>{p}</span>)}</div>
              <div className="flex gap-1">{capturedWhite.map((p, i) => <span key={i}>{p}</span>)}</div>
            </div>

            {/* Board */}
            <div className="aspect-square max-w-md mx-auto mb-6">
              <div className="grid grid-cols-8 h-full border-2 border-[#8B5CF6]/40 rounded-lg overflow-hidden">
                {board.map((row, r) =>
                  row.map((piece, c) => {
                    const isLight = (r + c) % 2 === 0;
                    const isSelected = selectedSquare?.[0] === r && selectedSquare?.[1] === c;
                    
                    return (
                      <button
                        key={`${r}-${c}`}
                        onClick={() => handleSquareClick(r, c)}
                        className={`aspect-square flex items-center justify-center text-3xl md:text-4xl transition-all ${
                          isLight ? "bg-[#2A2A5A]" : "bg-[#1A1A3A]"
                        } ${isSelected ? "ring-2 ring-[#8B5CF6] ring-inset bg-[#8B5CF6]/30" : ""} hover:bg-[#8B5CF6]/20`}
                      >
                        {piece && (
                          <span className={isWhitePiece(piece) ? "text-white drop-shadow-lg" : "text-gray-400"}>
                            {piece}
                          </span>
                        )}
                      </button>
                    );
                  })
                )}
              </div>
            </div>

            {/* Controls */}
            <div className="flex justify-center gap-4">
              <button
                onClick={resetGame}
                className="btn-neon px-6 py-3 bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] rounded-xl font-semibold text-white font-[Exo_2]"
              >
                {gameOver ? "Jogar Novamente" : "Reiniciar"}
              </button>
              <Link
                href="/games"
                className="px-6 py-3 border-2 border-[#8B5CF6] rounded-xl font-semibold text-white font-[Exo_2] hover:bg-[#8B5CF6]/20 transition-colors"
              >
                Outros Jogos
              </Link>
            </div>

            {gameOver && (
              <div className="mt-6 p-4 rounded-xl bg-gradient-to-r from-[#8B5CF6]/20 to-[#3B82F6]/20 border border-[#8B5CF6]/40 text-center">
                <p className="text-2xl font-bold font-[Orbitron] text-[#06B6D4]">
                  {winner === "Brancas" ? "🏆 Você venceu! +800 pts" : "😢 Você perdeu! +50 pts"}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
}

export default PlayChess;
