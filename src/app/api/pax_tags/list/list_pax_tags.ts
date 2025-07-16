import semver from "semver";
import { CustomAPIError } from "@/utils/api/custom_error";
import { PaxTagsSchema, PaxTagsSchemaType } from "./models";

export const ExecuteListPaxTags = async (): Promise<[object, number]> => {
  const apiUrl = process.env.PAX_TAGS_API_URL!;
  const username = process.env.AZURE_PAT_USERNAME!;
  const password = process.env.AZURE_PAT!;
  const credentials = btoa(`${username}:${password}`);

  const res = await fetch(apiUrl, {
    headers: {
      Authorization: `Basic ${credentials}`,
      "Content-Type": "application/json",
    },
  });

  if (res.status !== 200) {
    let message: string;
    try {
      const errBody = await res.json();
      message = errBody.message ?? JSON.stringify(errBody);
    } catch {
      message = await res.text();
    }
    throw new CustomAPIError({
      clientMessage: `HTTP ${res.status} – ${message}`,
      innerError: `HTTP ${res.status} – ${message}`,
      statusCode: res.status,
    });
  }

  const data = await res.json();

  console.log(data);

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
