import { 
  FaArrowLeft,
  FaArrowRight,
  FaTrash
} from "react-icons/fa"
import { FaFloppyDisk } from "react-icons/fa6"

export default function NavButtons ({
    fLen,
    currentImgId,
    setCurrentImgId,
    currentImg,
    rectBounds,
    setRectBounds,
    isDrawing,
    setRenderFlip,
    renderFlip,
    labelsDone,
    setLabelsDone
}) {
    // console.log(currentImg)
    return <div className='button-container'>
        <button disabled={
            !fLen || currentImgId < 1
        } onClick={() => {
            const lastFile = currentImg;
            if (!!rectBounds && !localStorage.getItem(lastFile.name)) {
                const confirmNav = confirm("Leave without saving to changes?");
                if (!confirmNav) return;
            }
            setCurrentImgId(currentImgId - 1);
        }}><FaArrowLeft /></button>

        <button disabled={
            !fLen || currentImgId === -1 || currentImgId > fLen - 2
        } onClick={() => {
            const lastFile = currentImg;
            if (!!rectBounds && !localStorage.getItem(lastFile.name)) {
                const confirmNav = confirm("Leave without saving to changes?");
                if (!confirmNav) return;
            }
            setCurrentImgId(currentImgId+1);
        }}><FaArrowRight /></button>

        {/* <button disabled={
            !fLen || !rectBounds || isDrawing
        } onClick={() => {
            if (!rectBounds) {
                alert("No rect data")
                return;
            }
            if (localStorage.getItem(currentImg.name)) {
                const confirmOver = confirm("Are you sure to overwrite?");
                if (!confirmOver) return;
            }
            localStorage.setItem(currentImg.name, JSON.stringify(rectBounds));
            setLabelsDone(labelsDone+1);
            setRenderFlip(!renderFlip)
        }}><FaFloppyDisk /></button> */}
        
        <button disabled={
            !fLen || !rectBounds || isDrawing
        } onClick={() => {
            if (localStorage.getItem(currentImg.name)) {
                const confirmDel = confirm("Are you sure to delete this box?");
                if (!confirmDel) return;
                setLabelsDone(labelsDone-1);
                localStorage.removeItem(currentImg.name);
            }
            setRectBounds(null);
        }}><FaTrash /></button>
    </div>
}