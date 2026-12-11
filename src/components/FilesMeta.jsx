export default function FilesMeta ({
    fLen,
    labelsDone
}) {
    return (
    <div id="files-meta" style={{visibility: !!fLen ? "visible" : "hidden"}}>
        <span>Total: {labelsDone} / {fLen} images</span>
    </div>
    )
}