"use client";

import { AdminHeader } from "../AdminHeader";
import BankQrScanner from "./components/BankQrScanner";
import { normalizeVietQRFromEmv } from "./helpers";

export default function QRCodePage() {
  const handleSubmit = (parsed: any) => {
    console.log("Kết quả QR parse:", parsed);
    /**
     * parsed = {
     *   raw: "000201010211...",
     *   json: {...},     // nếu là JSON
     *   emv: {...},      // nếu là QR ngân hàng (EMV)
     * }
     */

    console.log(normalizeVietQRFromEmv(parsed.emv as any));
  };
  return (
    <>
      <AdminHeader titlePage="QR code" />

      <main>
        <BankQrScanner onSubmit={handleSubmit} />
      </main>
    </>
  );
}
