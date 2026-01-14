"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

/* ---------------- LOADER ---------------- */
function Loader() {
  return (
    <div className="h-screen flex items-center justify-center bg-black text-white text-xl">
      Loading PDF…
    </div>
  );
}

/* ---------------- MAIN CONTENT ---------------- */
function PdfContent() {
  const searchParams = useSearchParams();
  const file = searchParams.get("file");

  const [pdfUrl, setPdfUrl] = useState(null);

  useEffect(() => {
    if (file) {
      setPdfUrl(`/assets/disclosures/${file}`);
    }
  }, [file]);

  if (!file) {
    return (
      <div className="h-screen flex items-center justify-center bg-black text-white text-xl">
        No file selected
      </div>
    );
  }

  if (!pdfUrl) {
    return (
      <div className="h-screen flex items-center justify-center bg-black text-white text-xl">
        Preparing PDF…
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

/* ---------------- PAGE ---------------- */
export default function PdfViewerPage() {
  return (
    <Suspense fallback={<Loader />}>
      <PdfContent />
    </Suspense>
  );
}
