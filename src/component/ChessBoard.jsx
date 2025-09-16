import React, { useState } from 'react'
import whitePawn from "../assets/white_pawn.png"
import whiteRook from "../assets/white_rook.png"
import whiteKnight from "../assets/white_knight.png"
import whiteBishop from "../assets/white_bishop.png"
import whiteQueen from "../assets/white_queen.png"
import whiteKing from "../assets/white_king.png"
import blackPawn from "../assets/black_pawn.png"
import blackRook from "../assets/black_rook.png"
import blackKnight from "../assets/black_knight.png"
import blackBishop from "../assets/black_bishop.png"
import blackQueen from "../assets/black_queen.png"
import blackKing from "../assets/black_king.png"
import ChoosePieceModal from './ChoosePieceModal'
import { IoMdClose } from 'react-icons/io'

export default function ChessBoard() {
    const moveAudio = new Audio("/sounds/move.mp3")
    const captureAudio = new Audio("/sounds/capture.mp3")
    let width = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
    let height = ['1', '2', '3', '4', '5', '6', '7', '8'];
    const [pieces, setPieces] = useState({
        "white_Pawn1": { row: 1, col: 0, image: whitePawn, type: "pawn", color: "white" },
        "white_Pawn2": { row: 1, col: 1, image: whitePawn, type: "pawn", color: "white" },
        "white_Pawn3": { row: 1, col: 2, image: whitePawn, type: "pawn", color: "white" },
        "white_Pawn4": { row: 1, col: 3, image: whitePawn, type: "pawn", color: "white" },
        "white_Pawn5": { row: 1, col: 4, image: whitePawn, type: "pawn", color: "white" },
        "white_Pawn6": { row: 1, col: 5, image: whitePawn, type: "pawn", color: "white" },
        "white_Pawn7": { row: 1, col: 6, image: whitePawn, type: "pawn", color: "white" },
        "white_Pawn8": { row: 1, col: 7, image: whitePawn, type: "pawn", color: "white" },
        "white_Rook1": { row: 0, col: 0, image: whiteRook, type: "rook", color: "white" },
        "white_Rook2": { row: 0, col: 7, image: whiteRook, type: "rook", color: "white" },
        "white_Knight1": { row: 0, col: 1, image: whiteKnight, type: "knight", color: "white" },
        "white_Knight2": { row: 0, col: 6, image: whiteKnight, type: "knight", color: "white" },
        "white_Bishop1": { row: 0, col: 2, image: whiteBishop, type: "bishop", color: "white" },
        "white_Bishop2": { row: 0, col: 5, image: whiteBishop, type: "bishop", color: "white" },
        "white_Queen": { row: 0, col: 3, image: whiteQueen, type: "queen", color: "white" },
        "white_King": { row: 0, col: 4, image: whiteKing, type: "king", color: "white" },
        "black_Pawn1": { row: 6, col: 0, image: blackPawn, type: "pawn", color: "black" },
        "black_Pawn2": { row: 6, col: 1, image: blackPawn, type: "pawn", color: "black" },
        "black_Pawn3": { row: 6, col: 2, image: blackPawn, type: "pawn", color: "black" },
        "black_Pawn4": { row: 6, col: 3, image: blackPawn, type: "pawn", color: "black" },
        "black_Pawn5": { row: 6, col: 4, image: blackPawn, type: "pawn", color: "black" },
        "black_Pawn6": { row: 6, col: 5, image: blackPawn, type: "pawn", color: "black" },
        "black_Pawn7": { row: 6, col: 6, image: blackPawn, type: "pawn", color: "black" },
        "black_Pawn8": { row: 6, col: 7, image: blackPawn, type: "pawn", color: "black" },
        "black_Rook1": { row: 7, col: 0, image: blackRook, type: "rook", color: "black" },
        "black_Rook2": { row: 7, col: 7, image: blackRook, type: "rook", color: "black" },
        "black_Knight1": { row: 7, col: 1, image: blackKnight, type: "knight", color: "black" },
        "black_Knight2": { row: 7, col: 6, image: blackKnight, type: "knight", color: "black" },
        "black_Bishop1": { row: 7, col: 2, image: blackBishop, type: "bishop", color: "black" },
        "black_Bishop2": { row: 7, col: 5, image: blackBishop, type: "bishop", color: "black" },
        "black_Queen": { row: 7, col: 3, image: blackQueen, type: "queen", color: "black" },
        "black_King": { row: 7, col: 4, image: blackKing, type: "king", color: "black" },
    })

    let boardSquare = [];
    const [highlightSquares, setHighlightSquares] = useState([])
    const [open, setOpen] = useState(false)
    const [pawnColor, setPawnColor] = useState("")
    const [promotePawnKey, setPromotePawnKey] = useState(null)
    const [promoteRow, setPromoteRow] = useState(0)
    const [promoteCol, setPromoteCol] = useState(0)


    const getMoves = (piece, pieceKey) => {
        let moves = [];

        if(piece.type === "pawn"){
            if(piece.color === "white"){
                if(!Object.values(pieces).find(p => p.row === piece.row + 1 && p.col === piece.col)){
                    moves.push({row: piece.row + 1, col: piece.col, pieceName:pieceKey})
                }
                if (Object.values(pieces).find(p => p.row === piece.row + 1 && p.col === piece.col - 1 && p.color === "black")){
                    moves.push({ row: piece.row + 1, col: piece.col - 1, pieceName: pieceKey, type: "eat" })
                } 
                if (Object.values(pieces).find(p => p.row === piece.row + 1 && p.col === piece.col + 1 && p.color === "black")) {
                    moves.push({ row: piece.row + 1, col: piece.col + 1, pieceName: pieceKey, type: "eat" })
                } 
                if(piece.row === 1 && !Object.values(pieces).find(p => p.row === piece.row + 2 && p.col === piece.col)){
                    moves.push({ row: piece.row + 2, col: piece.col, pieceName: pieceKey })
                }
            }else{
                if (!Object.values(pieces).find(p => p.row === piece.row - 1 && p.col === piece.col)) {
                    moves.push({ row: piece.row - 1, col: piece.col, pieceName: pieceKey })
                }
                if (Object.values(pieces).find(p => p.row === piece.row - 1 && p.col === piece.col - 1 && p.color === "white")) {
                    moves.push({ row: piece.row - 1, col: piece.col - 1, pieceName: pieceKey, type: "eat" })
                }
                if (Object.values(pieces).find(p => p.row === piece.row - 1 && p.col === piece.col + 1 && p.color === "white")) {
                    moves.push({ row: piece.row - 1, col: piece.col + 1, pieceName: pieceKey, type: "eat" })
                }
                if (piece.row === 6 && !Object.values(pieces).find(p => p.row === piece.row - 2 && p.col === piece.col)) {
                    moves.push({ row: piece.row - 2, col: piece.col, pieceName: pieceKey })
                }  
            }
        }else if(piece.type === "rook"){
            for (let r = piece.row + 1; r < 8; r++) {
            
                let blocked = Object.values(pieces).find(p => p.row === r && p.col === piece.col)
                if (Object.values(pieces).find(p => p.row === r && p.col === piece.col)){
                    if(blocked.color === piece.color){
                        break;
                    }else{
                        moves.push({ row: r, col: piece.col, pieceName: pieceKey, type: "eat" })
                        break;
                    }
                    
                }else{
                    moves.push({ row: r, col: piece.col, pieceName: pieceKey })
                }
                
            };
            for (let r = piece.row - 1; r >= 0; r--) {
                let blocked = Object.values(pieces).find(p => p.row === r && p.col === piece.col)
                if (Object.values(pieces).find(p => p.row === r && p.col === piece.col)) {
                    if (blocked.color === piece.color ) {
                        break;
                    } else {
                        moves.push({ row: r, col: piece.col, pieceName: pieceKey, type: "eat" })
                        break;
                    }

                } else {
                    moves.push({ row: r, col: piece.col, pieceName: pieceKey })
                }
            };
            for (let c = piece.col + 1; c < 8; c++) {
                let blocked = Object.values(pieces).find(p => p.row === piece.row && p.col === c)
                if (Object.values(pieces).find(p => p.row === piece.row && p.col === c)) {
                    if (blocked.color === piece.color) {
                        break;
                    } else {
                        moves.push({ row: piece.row, col: c, pieceName: pieceKey, type: "eat" })
                        break;
                    }

                } else {
                    moves.push({ row: piece.row, col: c, pieceName: pieceKey })
                }
            };
            for (let c = piece.col - 1; c >= 0; c--) {
                let blocked = Object.values(pieces).find(p => p.row === piece.row && p.col === c)
                if (Object.values(pieces).find(p => p.row === piece.row && p.col === c)) {
                    if (blocked.color === piece.color) {
                        break;
                    } else {
                        moves.push({ row: piece.row, col: c, pieceName: pieceKey, type: "eat" })
                        break;
                    }

                } else {
                    moves.push({ row: piece.row, col: c, pieceName: pieceKey })
                }
            };
        }else if(piece.type === "knight"){
            const knightMoves = [
                { row: piece.row + 2, col: piece.col + 1 },
                { row: piece.row + 2, col: piece.col - 1 },
                { row: piece.row - 2, col: piece.col + 1 },
                { row: piece.row - 2, col: piece.col - 1 },
                { row: piece.row + 1, col: piece.col + 2 },
                { row: piece.row + 1, col: piece.col - 2 },
                { row: piece.row - 1, col: piece.col + 2 },
                { row: piece.row - 1, col: piece.col - 2 },
            ];

            knightMoves.forEach(move => {
                if (move.row >= 0 && move.row < 8 && move.col >= 0 && move.col < 8) {
                    const blocked = Object.values(pieces).find(p => p.row === move.row && p.col === move.col);

                    if (!blocked) {
                        moves.push({ row: move.row, col: move.col, pieceName: pieceKey });
                    } else if (blocked.color !== piece.color) {
                        moves.push({ row: move.row, col: move.col, pieceName: pieceKey, type: "eat" });
                    }
                }
            });
        }else if(piece.type === "bishop"){
            for(let i = piece.row; i < 8; i++){
                let y = i+1
                moves.push({row:i, col: y, pieceName: pieceKey})
            }
        }

        return moves
    }

    const handlePieceHighlight = (piece, pieceKey) => {
        const moves = getMoves(piece, pieceKey);
        if(highlightSquares.length === 0){
            setHighlightSquares(moves)
        }else{
            setHighlightSquares([])
        }
    }
    const handlePromotion = (selectedPiece) => {
        const enemyPiece = Object.keys(pieces).find(e => pieces[e].row === promoteRow && pieces[e].col === promoteCol)
        setPieces(prev => {
            let newPieces = {...prev}
            if (enemyPiece) {
                delete newPieces[enemyPiece]
                captureAudio.play();
            } else {
                moveAudio.play();
            }
            const piece = newPieces[promotePawnKey]

            const pieceImages = {
                white: {queen: whiteQueen, knight: whiteKnight, rook: whiteRook, bishop: whiteBishop},
                black: {queen: blackQueen, knight: blackKnight, rook: blackRook, bishop: blackBishop}
            }

            newPieces[promotePawnKey] = {
                ...piece,
                type: selectedPiece,
                image: pieceImages[piece.color][selectedPiece],
                row: promoteRow,
                col: promoteCol
            }
            return newPieces;
        })
        setOpen(false)
        setPromotePawnKey(null)
        setPromoteRow(0)
        setPromoteCol(0)
    }
    // const changePiece = (pawn) => {
    //     const enemyPiece = Object.keys(pieces).find(e => pieces[e].row === row && pieces[e].col === col)
    //     setPieces(prev => {
    //         let newPieces = { ...prev }
    //         if (enemyPiece) {
    //             delete newPieces[enemyPiece]
    //             captureAudio.play();
    //         } else {
    //             moveAudio.play();
    //         }
    //         newPieces[pieceKey] = {
    //             ...newPieces[pieceKey],
    //             row,
    //             col,
    //         }
    //         return newPieces;
    //     })
    // }

    const handlePieceMove = (pieceKey, row, col) => {

        const enemyPiece = Object.keys(pieces).find(e => pieces[e].row === row && pieces[e] .col === col)

        if(row === 7 && pieces[pieceKey].type === "pawn" || row === 0 && pieces[pieceKey].type === "pawn"){
            setOpen(true)
            setPawnColor(pieces[pieceKey].color)
            setPromotePawnKey(pieceKey)
            setPromoteRow(row)
            setPromoteCol(col)
        }else{
            setPieces(prev => {
                let newPieces = { ...prev }
                if (enemyPiece) {
                    delete newPieces[enemyPiece]
                    captureAudio.play();
                } else {
                    moveAudio.play();
                }
                newPieces[pieceKey] = {
                    ...newPieces[pieceKey],
                    row,
                    col,
                }
                return newPieces;
            })
        }    
        setHighlightSquares([])
    }


    for (let i = height.length-1; i >= 0; i--) {
        for (let j = 0; j < width.length; j++) {
            let pieceKey = Object.keys(pieces).find(key => pieces[key].row === i && pieces[key].col === j )
            let piece = Object.values(pieces).find(p => p.row === i && p.col === j)
            let isHighlight = highlightSquares.find((sq) => sq.row === i && sq.col === j)
            boardSquare.push(<div key={`${i}${j}`} className={`${(j + i + 2) % 2 == 0 ? "bg-amber-950" : "bg-amber-50"} w-full h-full flex justify-center items-center`}>{piece && <img src={piece.image} alt="" width={50} className='cursor-pointer' onClick={() => handlePieceHighlight(piece, pieceKey)} />} {isHighlight && <div className={`bg-[#293488a2] rounded-full w-5 h-5 cursor-pointer absolute ${isHighlight.type === "eat" && "bg-[#882929a2]"}`} onClick={() => handlePieceMove(isHighlight.pieceName, i, j)}></div>}</div>)
        }
    }
  return (
    <div className='bg-gray-800 w-full h-screen flex justify-center items-center'>
        <div className='h-full w-[750px] flex flex-col gap-2 items-center justify-center'>  
            <div className='flex gap-2'>
                <div className='grid grid-cols-1 grid-rows-8 h-[650px] justify-items-center items-center'>
                    {height.reverse().map((item, index) => (
                        <p key={index} className='font-bold font-sans text-white'>{item}</p>
                    ))} 
                </div>
                <div className='w-[650px] h-[650px] grid grid-cols-8 grid-rows-8 items-center justify-items-center'>
                    {boardSquare}
                </div>
            </div>
            <div className='grid grid-cols-8 w-[650px] justify-items-center items-center'>
                {width.map((item,index) => (
                    <p key={index} className='font-bold font-sans text-white'>{item.toUpperCase()}</p>
                ))}
            
            </div>
        </div>
          <div className='h-[450px] w-20 flex flex-col justify-center items-center gap-5'>
              {open && 
              <>
                <ChoosePieceModal color={pawnColor} onSelect={handlePromotion}/> 
                <IoMdClose className='text-white cursor-pointer' size={30} onClick={() => setOpen(false)} />
              </>
              }
        </div>
    </div>
  )
}
