// eslint-disable-next-line @typescript-eslint/no-require-imports
const OSS = require("ali-oss");

import { createId } from "@paralleldrive/cuid2";

import {
  getSessionToken,
  getTempUploadCredentials,
} from "@/services/cloud/cloudServices";

export const convertName = (
  formatFile: string,
  fileName: string,
  folder: string,
) => {
  const extension = fileName.split(".").pop();
  const uuid = createId();

  return `/assets/images/build-your-figs/${folder}/${formatFile}-${uuid}.${extension}`;
};
export const handleGetSessionToken = async () => {
  try {
    const { data } = await getSessionToken();

    return data;
  } catch (error) {
    console.log(error);
  }
};

export const handleGetTempUploadCredentials = async () => {
  try {
    const sessionToken: string = await handleGetSessionToken();

    if (!sessionToken) {
      console.log("No session token");
      return;
    }

    const response = await getTempUploadCredentials(sessionToken);

    if (!response.success) {
      console.log("Get tem upload credential fail!!!");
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
  folder: string,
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
      const fileName = convertName(nameImg, file.name, folder);
      const data = await client.put(fileName, file);
      return { ...data, field };
    });

    const result = await Promise.all(promises);

    return result;
  } catch (error) {
    console.log(error);
  }
};
