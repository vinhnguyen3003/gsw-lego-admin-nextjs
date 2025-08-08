"use client";

import Image from "next/image";

import { InputPassword } from "@/components/common/InputCustom/InputPassword";
import { InputSearch } from "@/components/common/InputCustom/InputSearch";
import { InputText } from "@/components/common/InputCustom/InputText";
import { STATIC_ASSETS_URL } from "@/constants/common";

export default function LoginPage() {
  return (
    <div className="flex h-screen items-center justify-between gap-4 bg-white p-6">
      <div className="flex h-full w-full items-center justify-center">
        <div className="flex flex-col gap-4">
          <InputText />
          <InputPassword />

          <InputSearch />
        </div>
      </div>

      <div className="h-full w-full">
        <Image
          src={`${STATIC_ASSETS_URL}/images/banners/banner-profile-2.png`}
          alt=""
          height={1000}
          width={1000}
          className="h-full w-full object-cover"
        />
      </div>
    </div>
  );
}
