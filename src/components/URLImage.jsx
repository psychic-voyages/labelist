import { Image as KImage } from "react-konva";
import useImage from "use-image";

export default function URLImage ({src, ...rest}) {
  const [displayImage] = useImage(src);
  return <KImage image={displayImage} {...rest} />
}