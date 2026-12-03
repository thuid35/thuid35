import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

const mark =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="20 12 420 420">' +
  '<rect fill="#111" x="98" y="172" width="42" height="40"/>' +
  '<path fill="#111" d="M76 232H140A60 60 0 0 0 200 172H240A100 100 0 0 1 140 272H76Z"/>' +
  '<path fill="#111" d="M242 172H282A60 60 0 0 0 342 232H384V272H342A100 100 0 0 1 242 172Z"/>' +
  "</svg>";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#FFFFFF" }}>
        <img src={`data:image/svg+xml;utf8,${encodeURIComponent(mark)}`} width={180} height={180} alt="" />
      </div>
    ),
    size,
  );
}
