import React from 'react'
import whiteQueen from '../assets/white_queen.png'
import whiteKnight from '../assets/white_knight.png'
import whiteRook from '../assets/white_rook.png'
import whiteBishop from '../assets/white_bishop.png'
import blackQueen from '../assets/black_queen.png'
import blackKnight from '../assets/black_knight.png'
import blackRook from '../assets/black_rook.png'
import blackBishop from '../assets/black_bishop.png'


export default function ChoosePieceModal({ color, onSelect }) {
  return (
    <div className='bg-white h-full grid grid-cols-1 w-20 grid-rows-4 items-center justify-items-center'>
      {color === "white" ?
        (<>
          <div className='cursor-pointer'><img src={whiteQueen} alt="" width={50} onClick={() => onSelect("queen")} /></div>
          <div className='cursor-pointer'><img src={whiteKnight} alt="" width={50} onClick={() => onSelect("knight")} /></div>
          <div className='cursor-pointer'><img src={whiteRook} alt="" width={50} onClick={() => onSelect("rook")} /></div>
          <div className='cursor-pointer'><img src={whiteBishop} alt="" width={50} onClick={() => onSelect("bishop")} /></div>
        </>) :
        (<>
          <div className='cursor-pointer'><img src={blackQueen} alt="" width={50} onClick={() => onSelect("queen")} /></div>
          <div className='cursor-pointer'><img src={blackKnight} alt="" width={50} onClick={() => onSelect("knight")} /></div>
          <div className='cursor-pointer'><img src={blackRook} alt="" width={50} onClick={() => onSelect("rook")} /></div>
          <div className='cursor-pointer'><img src={blackBishop} alt="" width={50} onClick={() => onSelect("bishop")} /></div>
        </>)}

    </div>
  )
}
