import { 
  FaHandPaper
} from "react-icons/fa";
import { MdRectangle } from 'react-icons/md';

export default function ToolButtons ({
    currentTool,
    setCurrentTool,
    currentImg
}) {
    return (
    <div className='button-container'>
        <button disabled={
            currentTool === "pan" || !currentImg
        } onClick={() => {
            setCurrentTool("pan")
        }}><FaHandPaper /></button>
        <button disabled={
            currentTool === "draw" || !currentImg
        } onClick={() => {
            setCurrentTool("draw")
        }}><MdRectangle /></button>
    </div>
    )
}