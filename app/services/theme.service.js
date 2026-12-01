const THEME_FILE_PAGE_SIZE = 250;
const MAX_THEME_FILE_PAGES = 10;

function extractAppBlockRefs(content) {
  const refs = [];
  const regex = /shopify:\/\/apps\/([^/]+)\/(?:blocks|sections)\/([^/]+)\/[^"\\]+/g;
  let match;

  while ((match = regex.exec(content)) !== null) {
    refs.push({ appName: match[1], blockHandle: match[2] });
  }

  return refs;
}

function extractAppBlocks(content, appName) {
  const installedBlocks = new Set();
  const appNames = Array.isArray(appName) ? appName : [appName];

  extractAppBlockRefs(content).forEach((ref) => {
    if (appNames.includes(ref.appName)) {
      installedBlocks.add(ref.blockHandle);
    }
  });

  return installedBlocks;
}

function isJsonTemplateFile(filename) {
  return filename?.startsWith("templates/") && filename.endsWith(".json");
}

function isProductJsonTemplateFile(filename) {
  return filename === "templates/product.json" ||
    /^templates\/product\.[^/]+\.json$/.test(filename || "");
}

function logBlockDetectionDiagnostics(appName, refs) {
  if (!refs.length) return;
  const appNames = Array.isArray(appName) ? appName : [appName];

  const discoveredRefs = refs
    .map((ref) => `${ref.appName}/${ref.blockHandle}`)
    .filter((value, index, arr) => arr.indexOf(value) === index);

  console.warn(
    `[ThemeBlocks] No blocks matched configured app handles "${appNames.join(", ")}". ` +
    `Discovered app block refs: ${discoveredRefs.join(", ")}`,
  );
}

async function getThemeForBlockScan(admin, themeId) {
  if (themeId) {
    const response = await admin.graphql(`#graphql
      query GetThemeForBlockScan($id: ID!) {
        theme(id: $id) {
          id
          name
          role
        }
      }
    `, { variables: { id: themeId } });
    const data = await response.json();
    return data?.data?.theme;
  }

  const response = await admin.graphql(`#graphql
    query GetThemesForBlockScan {
      themes(first: 10) {
        nodes {
          id
          name
          role
        }
      }
    }
  `);
  const data = await response.json();
  const allThemes = data?.data?.themes?.nodes || [];
  return allThemes.find((theme) => theme.role === "MAIN") || allThemes[0];
}

async function getJsonTemplateFiles(admin, themeId) {
  const files = [];
  let cursor = null;

  for (let page = 0; page < MAX_THEME_FILE_PAGES; page += 1) {
    const response = await admin.graphql(`#graphql
      query GetThemeTemplateFiles($id: ID!, $cursor: String, $first: Int!) {
        theme(id: $id) {
          files(first: $first, after: $cursor) {
            nodes {
              filename
              body {
                ... on OnlineStoreThemeFileBodyText {
                  content
                }
              }
            }
            pageInfo {
              hasNextPage
              endCursor
            }
          }
        }
      }
    `, { variables: { id: themeId, cursor, first: THEME_FILE_PAGE_SIZE } });
    const data = await response.json();
    const connection = data?.data?.theme?.files;
    if (!connection) break;

    connection.nodes
      .filter((file) => isJsonTemplateFile(file.filename))
      .forEach((file) => files.push(file));

    if (!connection.pageInfo?.hasNextPage) break;
    cursor = connection.pageInfo.endCursor;
  }

  return files;
}

async function getProductTemplateContent(admin, themeId = null) {
  const filename = "templates/product.json";

  if (themeId) {
    const response = await admin.graphql(`#graphql
    query GetProductTemplateContent($id: ID!, $filenames: [String!]!) {
      theme(id: $id) {
        id
        name
        role
        files(filenames: $filenames) {
          nodes {
            filename
            body {
              ... on OnlineStoreThemeFileBodyText {
                content
              }
            }
          }
        }
      }
    }
  `, { variables: { id: themeId, filenames: [filename] } });

    const data = await response.json();
    return data?.data?.theme?.files?.nodes?.[0]?.body?.content || "";
  }

  const response = await admin.graphql(`#graphql
    query GetMainThemeProductTemplate($filenames: [String!]!) {
      themes(first: 10) {
        nodes {
          id
          name
          role
          files(filenames: $filenames) {
            nodes {
              filename
              body {
                ... on OnlineStoreThemeFileBodyText {
                  content
                }
              }
            }
          }
        }
      }
    }
  `, { variables: { filenames: [filename] } });

  const data = await response.json();
  const themes = data?.data?.themes?.nodes || [];
  const theme = themes.find((node) => node.role === "MAIN") || themes[0];
  return theme?.files?.nodes?.[0]?.body?.content || "";
}

export const themeService = {

  async getAllThemes(admin) {
    const response = await admin.graphql(`
      query {
        themes(first: 20) {
          nodes {
            id
            name
            role
          }
        }
      }
    `);
    const data = await response.json();
    return (data?.data?.themes?.nodes || []).map(t => ({
      id: t.id,
      name: t.name,
      role: t.role,
    }));
  },

  async getAppEmbedStatus(admin, apiKey, embedHandle, themeId = null) {
    let query;

    if (themeId) {
      query = `#graphql
        query GetThemeFiles($id: ID!) {
          theme(id: $id) {
            id
            name
            role
            files(filenames: ["config/settings_data.json"]) {
              nodes {
                filename
                body {
                  ... on OnlineStoreThemeFileBodyText {
                    content
                  }
                }
              }
            }
          }
        }
      `;
      const response = await admin.graphql(query, { variables: { id: themeId } });
      const data = await response.json();
      const theme = data?.data?.theme;
      if (!theme) return { enabled: false };
      const fileContent = theme.files?.nodes?.[0]?.body?.content || "";
      return parseEmbedStatus(fileContent, embedHandle);
    }

    query = `#graphql
      query {
        themes(first: 10) {
          nodes {
            id
            name
            role
            files(filenames: ["config/settings_data.json"]) {
              nodes {
                filename
                body {
                  ... on OnlineStoreThemeFileBodyText {
                    content
                  }
                }
              }
            }
          }
        }
      }
    `;
    const response = await admin.graphql(query);
    const data = await response.json();
    const allThemes = data?.data?.themes?.nodes || [];
    const liveTheme = allThemes.find(t => t.role === "MAIN") || allThemes[0];
    if (!liveTheme) return { enabled: false };
    const fileContent = liveTheme.files?.nodes?.[0]?.body?.content || "";
    return parseEmbedStatus(fileContent, embedHandle);
  },

  async getInstalledAppBlocks(admin, appName, themeId = null) {
    const theme = await getThemeForBlockScan(admin, themeId);
    if (!theme) return [];

    const installedBlocks = new Set();
    const discoveredRefs = [];
    const templateFiles = await getJsonTemplateFiles(admin, theme.id);

    templateFiles.forEach(file => {
      const fileContent = file?.body?.content || "";
      if (!fileContent) return;
      discoveredRefs.push(...extractAppBlockRefs(fileContent));
      extractAppBlocks(fileContent, appName).forEach(b => installedBlocks.add(b));
    });

    if (installedBlocks.size === 0) {
      logBlockDetectionDiagnostics(appName, discoveredRefs);
    }

    return Array.from(installedBlocks);
  },

  async hasAppBlockInProductTemplate(admin, appName, blockHandle, themeId = null) {
    const theme = await getThemeForBlockScan(admin, themeId);
    if (!theme) return false;

    const productTemplateFiles = (await getJsonTemplateFiles(admin, theme.id))
      .filter((file) => isProductJsonTemplateFile(file.filename));

    if (productTemplateFiles.length === 0) {
      const fileContent = await getProductTemplateContent(admin, theme.id);
      return Boolean(fileContent && extractAppBlocks(fileContent, appName).has(blockHandle));
    }

    return productTemplateFiles.some((file) =>
      extractAppBlocks(file?.body?.content || "", appName).has(blockHandle)
    );
  },
};

function parseEmbedStatus(fileContent, embedHandle) {
  const blockMatches = [...fileContent.matchAll(
    new RegExp(`shopify:\\/\\/apps\\/[^"]*\\/${embedHandle}\\/[a-f0-9-]+`, 'g')
  )];

  if (blockMatches.length === 0) return { enabled: false };

  const blockKey = blockMatches[0][0];
  const blockIndex = fileContent.indexOf(blockKey);
  const surrounding = fileContent.slice(blockIndex, blockIndex + 300);

  const enabled = !surrounding.includes('"disabled": true') &&
    !surrounding.includes('"disabled":true');

  return { enabled };
}
