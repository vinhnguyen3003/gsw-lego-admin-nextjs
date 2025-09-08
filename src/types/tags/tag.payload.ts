/* eslint-disable @typescript-eslint/no-empty-object-type */

import { TableSearchParams } from "../common";

export interface GetAllTagsParams extends TableSearchParams {
  groupBy?: string[];
  tagIds?: string[];
}

export interface CreateTagPayload {
  categoryIds: string[];
  name: string;
  i18n: {
    en: string;
    vi: string;
  };
}

export interface UpdateTagPayload extends CreateTagPayload {}
