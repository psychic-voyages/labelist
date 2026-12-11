import { useEffect, useRef } from "react";

export default function SideFileList ({
    fileList,
    currentImg,
    rectBounds,
    currentImgId,
    setCurrentImgId
}) {
  const containerRef = useRef(null);
  const itemsRef = useRef(new Map());

  const scrollToId = (id) => {
      const container = containerRef.current;
      const target = itemsRef.current.get(id);
      if (!container || !target) return;
      const topPos = target.getBoundingClientRect().top - container.getBoundingClientRect().top + container.scrollTop;

      container.scrollTo({ top: topPos, behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToId(`${currentImgId}`);
  }, [currentImgId])

  return (
  <ul ref={containerRef} id="file-list">
      {
        fileList.map((file, idx) => {
          const hasKey = !!localStorage.getItem(file.name);
          return <li
            key={idx}
            ref = {(node) => {
              if (node) itemsRef.current.set(`${idx}`, node);
              else itemsRef.current.delete(`${idx}`);
            }}
            className={
              currentImg?.name === file.name ? 'selected-file' : ''
            }
            onClick={() => {
              const lastFile = currentImg;
              if (!!rectBounds && !localStorage.getItem(lastFile.name)) {
                const confirmNav = confirm("Leave without saving to changes?");
                if (!confirmNav) return;
              }
              setCurrentImgId(idx);
          }}>{file.name} {hasKey ? '\u{2705}' : '\u{274C}'}</li>
        })
      }
  </ul>
  )
}