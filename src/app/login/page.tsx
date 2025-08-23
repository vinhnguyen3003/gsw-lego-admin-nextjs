"use client";

import { getCookie } from "cookies-next/client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

import { ACCESS_TOKEN } from "@/constants/auth";
import { PAGE_LINKS, STATIC_ASSETS_URL } from "@/constants/common";

import { LoginForm } from "./form/LoginForm";

export default function LoginPage() {
  const router = useRouter();

  const token = getCookie(ACCESS_TOKEN);

  useEffect(() => {
    if (!token) return;

    router.push(PAGE_LINKS.dashboard);
  }, [token, router]);

  return (
    <div className="flex h-screen flex-col-reverse items-center justify-between gap-4 bg-white p-6 lg:flex-row">
      <div className="flex h-full w-full items-center justify-center">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <p className="text-3xl font-semibold text-black">Sign in</p>
            <p className="text-base font-medium text-neutral-700">
              Enter your Username and password to sign-in.
            </p>
          </div>
          <LoginForm />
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
