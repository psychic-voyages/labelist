import { useEffect, useState } from 'react'
import KStage from './components/KStage.jsx';
import NavButtons from './components/NavButtons.jsx';
import ToolButtons from './components/ToolButtons.jsx';
import FileSidebar from './components/FileSidebar.jsx';

function App() {
  const [ currentImgId, setCurrentImgId ] = useState(-1);
  const [ currentImg, setCurrentImg ] = useState(null);
  const [ currentTool, setCurrentTool ] = useState("pan");
  const [ fileList, setFileList ] = useState([]);
  const [ rectBounds, setRectBounds ] = useState(null);
  const [ isDrawing, setIsDrawing ] = useState(false);
  const [ renderFlip, setRenderFlip ] = useState(false);
  const [ setName, setSetName ] = useState("");
  const [ labelsDone, setLabelsDone ] = useState(0);

  useEffect(() => {
    async function readDimensions () {
      try {
        const nextFile = fileList[currentImgId];
        const objURL = URL.createObjectURL(nextFile);
        const { width, height } = await createImageBitmap(nextFile);
        setCurrentImg({
          name: nextFile.name,
          url: objURL,
          width,
          height
        });
        
      } catch (err) {
        console.error("Failed to load image: ", err);
      }
    }
    
    if (currentImgId === -1) return;
    readDimensions();
  }, [currentImgId]);

  useEffect(() => {
    setCurrentImgId(-1);
    setCurrentImg(null);
  }, [fileList])

  return (
    <div id="main-container">
    <FileSidebar
      setName={setName}
      setSetName={setSetName}
      fileList={fileList}
      setFileList={setFileList}
      labelsDone={labelsDone}
      setLabelsDone={setLabelsDone}
      currentImg={currentImg}
      setCurrentImgId={setCurrentImgId}
      rectBounds={rectBounds}
      currentImgId={currentImgId}
    />

    <div id="main-preview">
      <div id="edit-buttons">
        <NavButtons
          fLen={fileList.length}
          currentImgId={currentImgId}
          setCurrentImgId={setCurrentImgId}
          rectBounds={rectBounds}
          isDrawing={isDrawing}
          currentImg={currentImg}
          setRectBounds={setRectBounds}
          setRenderFlip={setRenderFlip}
          renderFlip={renderFlip}
          labelsDone={labelsDone}
          setLabelsDone={setLabelsDone}
        />
        <div>
          {currentImg && <span>
            {
              !!rectBounds && currentImg ? (
                `
                ${((rectBounds.x+rectBounds.width/2)/currentImg.width*100).toFixed(4)}
                ${((rectBounds.y+rectBounds.height/2)/currentImg.height*100).toFixed(4)}
                ${Math.abs((rectBounds.width/currentImg.width*100).toFixed(4))}
                ${Math.abs((rectBounds.height/currentImg.height*100).toFixed(4))}
                `
              ) : "No Bounding Box"
            }
          </span>}
        </div>
        <ToolButtons
          currentTool={currentTool}
          setCurrentTool={setCurrentTool}
          currentImg={currentImg}
        />
      </div>
      <KStage
        currentImg={currentImg}
        currentTool={currentTool}
        rectBounds={rectBounds}
        setRectBounds={setRectBounds}
        isDrawing={isDrawing}
        setIsDrawing={setIsDrawing}
        labelsDone={labelsDone}
        setLabelsDone={setLabelsDone}
      />
    </div>
    </div>
  )
}

export default App
