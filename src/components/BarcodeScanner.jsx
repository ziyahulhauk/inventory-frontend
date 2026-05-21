import { useState } from "react";

import BarcodeScannerComponent
from "react-qr-barcode-scanner";

function BarcodeScanner({ setSearch }) {

  const [scanned, setScanned] =
    useState("");

  const handleUpdate = (
    err,
    result
  ) => {

    if (result) {

      const text =
        result.text;

      /* avoid duplicate scans */

      if (text !== scanned) {

        setScanned(text);

        setSearch(text);
      }
    }
  };

  return (
    <div className="bg-white p-5 rounded-xl shadow mb-6">

      <h2 className="text-2xl font-bold mb-4">
        Barcode Scanner
      </h2>

      <div className="rounded-lg overflow-hidden border">

        <BarcodeScannerComponent
          width={500}
          height={300}
          onUpdate={handleUpdate}
        />

      </div>

      {scanned && (
        <p className="mt-3 text-green-600 font-semibold">
          Scanned: {scanned}
        </p>
      )}

    </div>
  );
}

export default BarcodeScanner;