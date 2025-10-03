"use client";

import { AdminHeader } from "../AdminHeader";
import BankQrScanner from "./components/BankQrScanner";
import { normalizeVietQRFromEmv } from "./helpers";

export default function QRCodePage() {
  return (
    <>
      <AdminHeader titlePage="QR code" />

      <main>
        <BankQrScanner
          backendUrl="/api/qr" // route API BE bạn muốn gửi lên (tạm thời mock cũng được)
          onSubmit={(result) => {
            console.log("QR parsed result:", result);
            alert("Đã quét xong QR, check console để xem dữ liệu");

            console.log(normalizeVietQRFromEmv(result.emv as any));
          }}
        />
      </main>
    </>
  );
}
