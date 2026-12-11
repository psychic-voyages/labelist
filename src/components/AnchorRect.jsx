import { useRef, useState } from 'react';
import { Rect } from 'react-konva';


export default function AnchorRect({
    x,
    y,
    anchor,
    setAnchor,
    anchorSel,
    cScale,
    imgName,
    rectBounds
}) {
    const [hovered, setHovered] = useState(false);
    const rectRef = useRef(null);
    const handleSize = 10/cScale;

    return (
        <Rect
            ref={rectRef}
            x={x-handleSize/2}
            y={y-handleSize/2}
            width={handleSize}
            height={handleSize}
            fill={ hovered ? "rgba(255, 255, 128)" : "rgba(255, 206, 73)"}
            draggable
            onMouseEnter={(e) => {
                setHovered(true);
                e.target.getStage().container().style.cursor = 'pointer';
            }}
            onMouseLeave={(e) => {
                setHovered(false);
                e.target.getStage().container().style.cursor = 'default';
            }}
            onDragMove={(e) => {
                const { x, y } = e.target.position();
                const nextAnchor = {...anchor};
                nextAnchor[anchorSel] = { x: x + handleSize/2, y: y + handleSize/2 };
                setAnchor(nextAnchor);
            }}
            onDragEnd={() => {
                localStorage.setItem(imgName, JSON.stringify(rectBounds));
            }}
        />
    );
}