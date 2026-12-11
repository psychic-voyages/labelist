import JSZip from 'jszip';

export default function SidebarSticky ({
    setName,
    setSetName,
    setFileList,
    setLabelsDone,
    fileList
}) {
    return (
    <div id="sidebar-sticky">
      <input type="file" id="pick-folder" webkitdirectory="true" multiple onChange={(e) => {
        {/* ~ there's certainly some sort of bug that will arise from this ~ */}
        const files = [...e.target.files]
        if (!files.length) return;
        setSetName(files[0].webkitRelativePath.split("/")[0]);
        
        let labeledF = 0;
        for (const file of files) {
          if (!!localStorage.getItem(file.name)) labeledF++;
        }
        setLabelsDone(labeledF);

        setFileList(files.sort((a,b)=>a.name.localeCompare(b.name)))
      }} />
      <label>
        Set Name:
        <input type="text" value={setName} onChange={(e) => {
          setSetName(e.target.value);
        }} />
      </label>
      <button onClick={async () => {
        if (!setName.length) {
          alert("You must name your set.");
          return;
        }
        const confirmZip = confirm("Are you sure to zip the records?");
        if (!confirmZip) return;
        const zip = new JSZip();

        await Promise.all(
          Array.from(fileList).map(async (file) => {
            const fileName = file.name;
            const rectData = localStorage.getItem(fileName);
            const { width, height } = await createImageBitmap(file);
            if (!rectData) return;
            const rectObj = JSON.parse(rectData);
            const normRect = [
              ((rectObj.x+rectObj.width/2)/width).toFixed(6),
              ((rectObj.y+rectObj.height/2)/height).toFixed(6),
              Math.abs((rectObj.width/width).toFixed(6)),
              Math.abs((rectObj.height/height).toFixed(6))
            ];
            const rectTxt = `0 ${normRect.join(" ")}`;
            const zipName = fileName.replace(/\.[^/.]+$/, ".txt"); 
            zip.file(`${zipName}`, rectTxt);
          })
        );

        const blob = await zip.generateAsync({type: 'blob'});
        const zipURL = URL.createObjectURL(blob);
        const zipLink = document.createElement('a');

        zipLink.href = zipURL;
        zipLink.download = `${setName}-labels-export.zip`
        zipLink.click();

      }}>Export Set</button>
    </div>
    )
}