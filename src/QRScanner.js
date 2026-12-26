/** @format */
import { useEffect, useRef } from "react";
import { Html5Qrcode } from "html5-qrcode";

export default function QrScanner({ onResult }) {
  const qrRef = useRef(null);
  const streamRef = useRef(null);
  const closedRef = useRef(false);

  useEffect(() => {
    if (qrRef.current) return;

    qrRef.current = new Html5Qrcode("qr-reader");

    qrRef.current
      .start(
        { facingMode: "environment" },
        { fps: 10, qrbox: 250 },
        async (decodedText) => {
          if (closedRef.current) return;
          closedRef.current = true;

          onResult(decodedText);

          await qrRef.current.stop();

          if (streamRef.current) {
            streamRef.current.getTracks().forEach((track) => track.stop());
            streamRef.current = null;
          }

          await qrRef.current.clear();
        }
      )
      .then(() => {
        const video = document.querySelector("#qr-reader video");
        if (video && video.srcObject) {
          streamRef.current = video.srcObject;
        }
      })
      .catch(console.error);

    return () => {
      if (!closedRef.current && streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
      }
    };
  }, [onResult]);

  return <div id='qr-reader' style={{ width: 320, margin: "auto" }} />;
}
