const STAGED_UPLOADS_CREATE = `#graphql
  mutation StagedUploadsCreate($input: [StagedUploadInput!]!) {
    stagedUploadsCreate(input: $input) {
      stagedTargets {
        url
        resourceUrl
        parameters { name value }
      }
      userErrors { field message }
    }
  }
`;

const FILE_CREATE = `#graphql
  mutation FileCreate($files: [FileCreateInput!]!) {
    fileCreate(files: $files) {
      files {
        id
        fileStatus
        alt
        ... on MediaImage {
          image { url }
          preview { image { url } }
        }
      }
      userErrors { field message code }
    }
  }
`;

const FILE_NODES = `#graphql
  query ReviewFileNodes($ids: [ID!]!) {
    nodes(ids: $ids) {
      id
      ... on MediaImage {
        image { url }
        preview { image { url } }
      }
    }
  }
`;

const FILE_POLL_ATTEMPTS = 5;
const FILE_POLL_DELAY_MS = 750;

function sanitizeFilename(name) {
  return String(name || "review-image")
    .replace(/[^a-zA-Z0-9._-]/g, "-")
    .slice(0, 120);
}

function getFileImageUrl(file) {
  return file?.preview?.image?.url || file?.image?.url || null;
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function uploadToStagedTarget(target, file) {
  const formData = new FormData();
  target.parameters.forEach((param) => formData.append(param.name, param.value));
  formData.append("file", file, sanitizeFilename(file.name));

  const response = await fetch(target.url, { method: "POST", body: formData });
  if (!response.ok) {
    throw new Error(`Image upload failed (${response.status})`);
  }
}

async function pollFileImageUrls(admin, fileIds) {
  if (!fileIds.length) return [];

  for (let attempt = 0; attempt < FILE_POLL_ATTEMPTS; attempt += 1) {
    if (attempt > 0) await wait(FILE_POLL_DELAY_MS);

    const response = await admin.graphql(FILE_NODES, { variables: { ids: fileIds } });
    const json = await response.json();
    const urls = (json.data?.nodes ?? []).map(getFileImageUrl).filter(Boolean);
    if (urls.length === fileIds.length) return urls;
  }

  return [];
}

export async function uploadReviewImagesToShopifyFiles(admin, files) {
  if (!files.length) return [];

  const stagedResponse = await admin.graphql(STAGED_UPLOADS_CREATE, {
    variables: {
      input: files.map((file) => ({
        filename: sanitizeFilename(file.name),
        mimeType: file.type,
        fileSize: String(file.size),
        resource: "IMAGE",
        httpMethod: "POST",
      })),
    },
  });
  const stagedJson = await stagedResponse.json();
  const stagedPayload = stagedJson.data?.stagedUploadsCreate;
  const stagedErrors = stagedPayload?.userErrors ?? [];
  if (stagedErrors.length) throw new Error(stagedErrors[0].message);

  const targets = stagedPayload?.stagedTargets ?? [];
  await Promise.all(targets.map((target, index) => uploadToStagedTarget(target, files[index])));

  const fileResponse = await admin.graphql(FILE_CREATE, {
    variables: {
      files: targets.map((target, index) => ({
        alt: `Customer review image ${index + 1}`,
        contentType: "IMAGE",
        originalSource: target.resourceUrl,
      })),
    },
  });
  const fileJson = await fileResponse.json();
  const filePayload = fileJson.data?.fileCreate;
  const fileErrors = filePayload?.userErrors ?? [];
  if (fileErrors.length) throw new Error(fileErrors[0].message);

  const createdFiles = filePayload?.files ?? [];
  const immediateUrls = createdFiles.map(getFileImageUrl).filter(Boolean);
  if (immediateUrls.length === files.length) return immediateUrls;

  const fileIds = createdFiles.map((file) => file?.id).filter(Boolean);
  const polledUrls = await pollFileImageUrls(admin, fileIds);
  if (polledUrls.length === files.length) return polledUrls;

  throw new Error("Images are still processing. Please try submitting again.");
}
