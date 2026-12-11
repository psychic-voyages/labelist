import FilesMeta from './FilesMeta';
import SidebarSticky from './SidebarSticky';
import SideFileList from './SideFileList';

export default function FileSidebar ({
    setName,
    setSetName,
    fileList,
    setFileList,
    labelsDone,
    setLabelsDone,
    currentImg,
    setCurrentImgId,
    rectBounds,
    currentImgId
}) {
    return (
    <div id="file-sidebar">
      <SidebarSticky
        fileList={fileList}
        setFileList={setFileList}
        setName={setName}
        setSetName={setSetName}
        setLabelsDone={setLabelsDone}
      />

      <SideFileList
        fileList={fileList}
        currentImg={currentImg}
        rectBounds={rectBounds}
        currentImgId={currentImgId}
        setCurrentImgId={setCurrentImgId}
      />

      <FilesMeta
        fLen={fileList.length}
        labelsDone={labelsDone}
      />
    </div>
    )
}