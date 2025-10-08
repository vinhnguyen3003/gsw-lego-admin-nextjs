"use client";

import { useState } from "react";

import { ImageWithLoader } from "@/components/common/ui/ImageCustom/ImageWithLoader";
import imageLoader from "@/utils/image-loader";

import { AdminHeader } from "../(private)/AdminHeader";
import BankQrScanner from "../(private)/qr-code/components/BankQrScanner";
import { normalizeVietQRFromEmv } from "../(private)/qr-code/helpers";
import { LoginForm } from "./form/LoginForm";

export default function LoginPage() {
  const [result, setResult] = useState<any>();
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
      <>
        <AdminHeader titlePage="QR code" />

        <main>
          <BankQrScanner onSubmit={handleSubmit} />
        </main>
      </>
    </>
  );
}
