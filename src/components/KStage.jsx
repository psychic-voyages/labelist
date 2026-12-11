import { useEffect, useRef, useState } from 'react'
import { Layer, Line, Rect, Stage, Text } from 'react-konva';
import URLImage from './URLImage.jsx';
import AnchorRect from './AnchorRect.jsx';


export default function KStage ({
    currentImg,
    currentTool,
    rectBounds,
    setRectBounds,
    isDrawing,
    setIsDrawing,
    labelsDone,
    setLabelsDone
}) {
    const [stageSize, setStageSize] = useState({
        width: 1,
        height: 1,
        scale: window.devicePixelRatio
    })
    const [ pointerAbs, setPointerAbs ] = useState({
        mx: 0,
        my: 0
    })
    const [ stageOffset, setStageOffset ] = useState({
        sx: 0,
        sy: 0,
    })
    const [ anchor, setAnchor ] = useState(null);
    const [ cScale, setCScale ] = useState(0.5);

    const containerRef = useRef(null);
    const stageRef = useRef(null)
    
    const handleMouseDown = () => {
        if (!currentImg) return;
        const stage = stageRef.current;
        if (!stage) return;
        const pointer = stage.getPointerPosition();
        if (!pointer) return;
        if (currentTool !== "draw") return;
        const { mx, my } = pointerAbs;

        if (!rectBounds) {
            if (!isDrawing) {
                setRectBounds({
                    x:mx, y:my, width: 0, height: 0
                });
                setIsDrawing(true);
            }
        } else {
            if (isDrawing) {
                setIsDrawing(false);
                localStorage.setItem(currentImg.name, JSON.stringify(rectBounds));
                setLabelsDone(labelsDone+1);
                setAnchor({
                    a: {
                        x: rectBounds.x,
                        y: rectBounds.y
                    },
                    b: {
                        x: rectBounds.x + rectBounds.width,
                        y: rectBounds.y + rectBounds.height
                    }
                })
            }
        }
    }

    const handleMouseMove = () => {
        const stage = stageRef.current;
        if (!stage) return;
        const pointer = stage.getPointerPosition()
        if (!pointer) return;
        
        const { x: px, y: py } = pointer;
        const { sx, sy } = stageOffset;
        const pMod = {
            mx: (px-sx)/cScale,
            my: (py-sy)/cScale
        }
        setPointerAbs({mx: pMod.mx, my:pMod.my});

        if (!rectBounds || !isDrawing || currentTool !== "draw") return;
        
        setRectBounds({
            ...rectBounds,
            width: pMod.mx - rectBounds.x,
            height: pMod.my - rectBounds.y
        })
    }

    const handleMouseUp = () => {
        if (currentTool === "pan") {
            const stage = stageRef.current;
            if (!stage) return;
            const { x: sx, y: sy } = stage.position();
            // console.log({sx, sy})
            setStageOffset({sx, sy});
        }
    }

    const handleWheel = (e) => {
        e.evt.preventDefault();
        if (!currentImg) return;
        const stage = stageRef.current;
        if (!stage) return;
        const oldScale = stage.scaleX();
        const pointer = stage.getPointerPosition();

        const mousePoint = {
            x: (pointer.x - stage.x()) / oldScale,
            y: (pointer.y - stage.y()) / oldScale
        }

        let direction = e.evt.deltaY > 0 ? 1 : -1;

        if (e.evt.ctrlKey) direction = -direction;

        const scaleBy = 1.075;
        const newScale = direction < 0 ? oldScale * scaleBy : oldScale / scaleBy;

        stage.scale({ x: newScale, y: newScale });
        setCScale(newScale);

        const newPos = {
            x: pointer.x - mousePoint.x * newScale,
            y: pointer.y - mousePoint.y * newScale
        }
        setPointerAbs({
            mx: mousePoint.x,
            my: mousePoint.y
        })
        setStageOffset({sx:newPos.x, sy: newPos.y})
        stage.position(newPos);
    }

    const updateSize = () => {
        if (!containerRef.current) return;
        
        // Get container width
        const newBounds = containerRef.current.getBoundingClientRect()
        
        // Calculate scale
        // const scale = containerWidth / sceneWidth;
        
        // Update state with new dimensions
        setStageSize({
            width: newBounds.width,
            height: newBounds.height,
            scale: stageSize.scale
        });
    };

    useEffect(() => {
        updateSize();
        window.addEventListener('resize', updateSize);
        
        return () => {
        window.removeEventListener('resize', updateSize);
        };
    }, []);

    useEffect(() => {
        const stage = stageRef.current;
        if (!stage) return;
        stage.position({x: 0, y: 0});
        setStageOffset({sx: 0, sy: 0});
        setRectBounds(null);
        if (!currentImg) {
            stage.scale({ x:1, y:1 })
            setCScale(1);
            return;
        }
        let nextBounds = localStorage.getItem(currentImg.name);
        if (!nextBounds) return;
        nextBounds = JSON.parse(nextBounds);
        const nextStageOffset = {
            sx: stage.scale().x * (-nextBounds.x - nextBounds.width/2) + stageSize.width/2,
            sy: stage.scale().y * (-nextBounds.y - nextBounds.height/2) + stageSize.height/2,
        }
        stage.position({x: nextStageOffset.sx, y: nextStageOffset.sy})
        setStageOffset(nextStageOffset);
        setRectBounds(nextBounds);
        setAnchor({
                    a: {
                        x: nextBounds.x,
                        y: nextBounds.y
                    },
                    b: {
                        x: nextBounds.x + nextBounds.width,
                        y: nextBounds.y + nextBounds.height
                    }
                })
    }, [currentImg]);

    useEffect(() => {
        if (!anchor) return;
        // console.log(anchor);
        const nextBounds = {
            x: anchor.a.x,
            y: anchor.a.y,
            width: anchor.b.x - anchor.a.x ,
            height: anchor.b.y - anchor.a.y 
        };
        setRectBounds(nextBounds);
    }, [anchor])

    return (
    <div ref={containerRef} id="editor-container">
        <Stage
        ref={stageRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onWheel={handleWheel}
        width={stageSize.width} 
        height={stageSize.height}
        scaleX={0.5}
        scaleY={0.5}
        draggable={currentTool === "pan" && !!currentImg}
        >
          <Layer>
            {currentImg === null && (<Text
              x={20}
              y={20}
              text="Upload/Select an image to begin"
              fontSize={20}
              fontFamily="Arial"
              fill="black"
            />)}
            {
                currentImg !== null && (
                    <URLImage src={currentImg.url}/>
                )
            }
          </Layer>

          <Layer>
            {rectBounds && (
                <Rect
                    {...rectBounds}
                    fill="rgba(0,0,255,0.25)"
                />
            )}
            {(rectBounds && !isDrawing && currentTool === "draw" && anchor) && (
                <>
                    <AnchorRect
                        x={anchor.a.x}
                        y={anchor.a.y}
                        setAnchor={setAnchor}
                        anchorSel="a"
                        anchor={anchor}
                        cScale={cScale}
                        rectBounds={rectBounds}
                        imgName={currentImg.name}
                    />
                    <AnchorRect
                        x={anchor.b.x}
                        y={anchor.b.y}
                        setAnchor={setAnchor}
                        anchorSel="b"
                        anchor={anchor}
                        cScale={cScale}
                        rectBounds={rectBounds}
                        imgName={currentImg.name}
                    />
                </>
            )}
          </Layer>

          <Layer>
            {(currentImg && (!rectBounds || isDrawing) && currentTool === "draw") && (
            <>
                <Line
                    points={[
                        -stageOffset.sx/cScale,pointerAbs.my, (stageSize.width-stageOffset.sx)/cScale, pointerAbs.my
                    ]}
                    stroke="black"
                    strokeWidth={2/cScale}
                    dash={[10/cScale]}
                />
                <Line
                    points={[
                        pointerAbs.mx, -stageOffset.sy/cScale, pointerAbs.mx, (stageSize.height-stageOffset.sy)/cScale
                    ]}
                    stroke="black"
                    strokeWidth={2/cScale}
                    dash={[10/cScale]}
                />
            </>
            )}
          </Layer>
        </Stage>
    </div>
    )
    
}