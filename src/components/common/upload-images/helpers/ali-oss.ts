// eslint-disable-next-line @typescript-eslint/no-require-imports
const OSS = require("ali-oss");

import { toast } from "sonner";

import { handleAxiosError } from "@/helpers/axios";
import {
  getSessionToken,
  getTempUploadCredentials,
} from "@/services/cloud/cloudHandlers";

export const convertName = (formatFile: string, fileName: string) => {
  const extension = fileName.split(".").pop();

  return `/images/build-your-figs/${formatFile}.${extension}`;
};

export const handleGetSessionToken = async () => {
  try {
    const response = await getSessionToken();

    if (!response.success) {
      toast.error(response.message || "Get session token failed");
      return;
    }

    return response.data;
  } catch (error) {
    const errorMessage = handleAxiosError(error);
    toast.error(errorMessage);
  }
};

export const handleGetTempUploadCredentials = async () => {
  try {
    const sessionToken = await handleGetSessionToken();

    if (!sessionToken) {
      console.log("No session token");
      return;
    }

    const response = await getTempUploadCredentials(sessionToken);

    if (!response.success) {
      toast.error(response.message || "Get upload credentials failed");
      return;
    }

    return response.data;
  } catch (error) {
    console.log(error);
  }
};

export const handleAliUpload = async (
  fileImg: File[],
  field: string,
  nameImg: string,
) => {
  try {
    const dataTempUploadCredentials = await handleGetTempUploadCredentials();

    if (!dataTempUploadCredentials) {
      console.log("No credentials");
      return;
    }

    const { AccessKeyId, AccessKeySecret, SecurityToken } =
      dataTempUploadCredentials;

    const client = new OSS({
      accessKeyId: AccessKeyId,
      accessKeySecret: AccessKeySecret,
      cname: true,
      endpoint: `${process.env.NEXT_PUBLIC_STATIC_ALI_OSS_DOMAIN}`,
      stsToken: SecurityToken,
      bucket: `${process.env.NEXT_PUBLIC_STATIC_ALI_OSS_BUCKET}`,
      region: `${process.env.NEXT_PUBLIC_STATIC_ALI_OSS_REGION}`,
    });

    if (fileImg.length === 0) return;

    const promises = fileImg.map(async (file) => {
      const fileName = convertName(nameImg, file.name);
      const data = await client.put(fileName, file);
      return { ...data, field };
    });

    const result = await Promise.all(promises);

    return result;
  } catch (error) {
    console.log(error);
  }
};
