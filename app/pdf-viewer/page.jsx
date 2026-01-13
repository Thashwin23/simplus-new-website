"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function PdfViewer() {
  const searchParams = useSearchParams();
  const file = searchParams.get("file");
  const [pdfUrl, setPdfUrl] = useState("");

  useEffect(() => {
    if (file) {
      setPdfUrl(`/assets/disclosures/${file}`);
    }
  }, [file]);

  if (!file) {
    return (
      <div className="h-screen flex items-center justify-center text-xl">
        No file selected
      </div>
    );
  }

  return (
    <div className="w-screen h-screen bg-black">
      <iframe
        src={pdfUrl}
        className="w-full h-full border-none"
        title="PDF Viewer"
      />
    </div>
  );
}
