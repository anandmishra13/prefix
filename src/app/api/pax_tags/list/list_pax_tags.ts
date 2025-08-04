import semver from "semver";
import { PaxTagsSchema, PaxTagsSchemaType } from "./models";
import { azureApiRequest } from "@/app/lib/api/azure_client";
import { REQUEST_METHODS } from "@/constants/common/enums/request_methods";

export const ExecuteListPaxTags = async (): Promise<[object, number]> => {
  const res = await azureApiRequest(
    REQUEST_METHODS.GET,
    process.env.PAX_TAGS_API_URL!,
    {},
    "Failed to fetch Pax Tags! Please try after sometime, or contact administrator.",
  );

  const data = await res.json();

  const parsedData = PaxTagsSchema.parse(data);

  const updatedTags = addLatestDefault(parsedData);

  return [updatedTags, 200];
};

const addLatestDefault = (tags: PaxTagsSchemaType) => {
  const flattenTags = tags.value.map((tag) =>
    tag.name.replace(/^refs\/tags\//, ""),
  );

  const stableVersions = flattenTags.filter(
    (version) => semver.valid(version) && !semver.prerelease(version),
  );

  if (stableVersions.length === 0) {
    return tags;
  }

  const latestTag = stableVersions.sort(semver.rcompare)[0];

  for (const tag of tags.value) {
    if (tag.name === `refs/tags/${latestTag}`) {
      tag.isLatest = true;
    }
  }

  return tags;
};
