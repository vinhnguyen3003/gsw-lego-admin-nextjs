"use client";

import { useState } from "react";

import { InputSearchWithParams } from "@/components/common/form/input/InputCustom/InputSearch/InputSearchWithParams";
import { FlexLayout } from "@/components/common/ui/FlexLayout";
import { RowsPageAndPagination } from "@/components/common/ui/RowsPageAndPagination";
import { SkeletonCustom } from "@/components/common/ui/SkeletonCustom";
import { PodBrickTable } from "@/components/common/ui/TableCustom/PodBrickTable";

import { AdminHeader } from "../AdminHeader";
import BankQrScanner from "../qr-code/components/BankQrScanner";
import { normalizeVietQRFromEmv } from "../qr-code/helpers";
import { useGetAllUser } from "./hooks";
import { userTableColumns } from "./table-columns";

export default function User() {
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
