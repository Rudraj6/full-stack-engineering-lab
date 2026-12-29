import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const appDir = path.dirname(fileURLToPath(import.meta.url));
const hubDir = path.resolve(appDir, "..");
const repoRoot = path.resolve(hubDir, "..");
const manifestPath = path.join(repoRoot, "revision-manifest.json");
const outputDir = path.join(hubDir, "public", "content");
const guidesPath = path.join(hubDir, "src", "data", "revision-guides.json");
const allowedExtensions = new Set([".md", ".jsx", ".js"]);
const trackMeta = {
  javascript: {
    icon: "braces",
    description:
      "JavaScript fundamentals, advanced concepts, execution behavior, and interview preparation.",
    sourceRoot: "01-javascript-interview-lab",
  },
  node: {
    icon: "server",
    description:
      "Server-side JavaScript, built-in modules, asynchronous execution, filesystem, streams, and HTTP.",
    sourceRoot: "02-Node.js Lab",
  },
  express: {
    icon: "network",
    description:
      "Backend architecture, REST APIs, middleware, routing, validation, authentication, and error handling.",
    sourceRoot: "03-Express.js-Lab",
  },
  react: {
    icon: "atom",
    description:
      "Components, props, state, hooks, routing, API integration, and frontend application architecture.",
    sourceRoot: "04-React.js Lab",
  },
  frontend: {
    icon: "panels-top-left",
    description:
      "HTML and other frontend foundations represented by the lessons currently in the repository.",
    sourceRoot: "5 — Frontend Foundations Lab",
  },
};

function assert(condition, message) {
  if (!condition) throw new Error(message);
}
function safeRelative(rel, label) {
  assert(
    typeof rel === "string" && rel.length > 0,
    `${label}: path must be a non-empty string`,
  );
  const normalized = rel.replaceAll("\\", "/");
  assert(
    !path.posix.isAbsolute(normalized) && !normalized.split("/").includes(".."),
    `${label}: unsafe path ${rel}`,
  );
  assert(
    !/(^|\/)(\.env[^/]*|node_modules|\.git)(\/|$)/i.test(normalized),
    `${label}: protected path refused`,
  );
  return normalized;
}
function slug(value) {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
function titleFromPath(rel) {
  const file = path.posix
    .basename(rel)
    .replace(/\.(md|jsx|js)$/i, "")
    .replace(/-revision$/i, "");
  return file
    .replace(/^\d+[-_ ]*/, "")
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (c) => c.toUpperCase());
}
function humanizeTitle(value) {
  return String(value)
    .replace(/^\d+\s*[-—.]?\s*/, "")
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\bNodejs\b/gi, "Node.js");
}
function formatFromPath(rel) {
  return path.posix.extname(rel).slice(1).toLowerCase();
}
function canonicalTopic(value) {
  return slug(String(value).replace(/^\d+\s*[-—.]?\s*/, ""));
}
function sourceModulePath(trackId, module) {
  if (trackId === "javascript")
    return "01-javascript-interview-lab/├── 01-fundamentals";
  const found = (module.sourceFiles || []).find(
    (f) => f && !/\.(md|jsx|js|json)$/i.test(f),
  );
  const source = (module.sourceFiles || []).find(
    (f) => f && /\.(js|jsx|html|css)$/i.test(f),
  );
  const chosen = found || source || "";
  if (!chosen) return trackMeta[trackId].sourceRoot;
  return path.posix.dirname(chosen.replaceAll("\\", "/"));
}
async function loadSourceExamples(trackId, revisionPath, topicTitle, sourceFiles) {
  let candidates = sourceFiles.filter((file) => /\.(js|jsx|html|css)$/i.test(file));
  if (trackId === "javascript") {
    const key = canonicalTopic(topicTitle);
    candidates = candidates.filter((file) =>
      canonicalTopic(titleFromPath(file)) === key,
    );
  } else {
    candidates = candidates.filter((file) => {
      const name = path.posix.basename(file);
      return file !== revisionPath &&
        !/revision/i.test(name) &&
        !/^(main|vite\.config|eslint\.config)/i.test(name);
    });
  }
  const examples = [];
  for (const file of candidates.slice(0, 3)) {
    const absolute = path.resolve(repoRoot, file);
    const relativeCheck = path.relative(repoRoot, absolute);
    if (relativeCheck.startsWith("..") || path.isAbsolute(relativeCheck)) continue;
    try {
      const code = await fs.readFile(absolute, "utf8");
      if (code.trim() && code.length <= 12000)
        examples.push({ path: file, title: path.posix.basename(file), code });
    } catch {
      // The main revision remains usable if an optional lesson example is absent.
    }
  }
  return examples;
}

await fs.mkdir(outputDir, { recursive: true });
const raw = await fs.readFile(manifestPath, "utf8");
let manifest;
try {
  manifest = JSON.parse(raw.replace(/^\uFEFF/, ""));
} catch (error) {
  throw new Error(`Invalid revision-manifest.json: ${error.message}`);
}
assert(Array.isArray(manifest.tracks), "Manifest must contain a tracks array");
let guides;
try {
  guides = JSON.parse(
    (await fs.readFile(guidesPath, "utf8")).replace(/^\uFEFF/, ""),
  );
} catch (error) {
  throw new Error(`Invalid revision-guides.json: ${error.message}`);
}
const normalizedTracks = [];
const copied = new Set();
const errors = [];

for (const track of manifest.tracks) {
  if (!track || typeof track.id !== "string" || !Array.isArray(track.modules)) {
    errors.push("Invalid track entry");
    continue;
  }
  const meta = trackMeta[track.id];
  if (!meta) {
    errors.push(`Unknown track id: ${track.id}`);
    continue;
  }
  const revisions = [];
  const modules = [];
  const usedIds = new Set();
  for (const mod of track.modules) {
    if (!mod || typeof mod !== "object") {
      errors.push(`${track.id}: invalid module entry`);
      continue;
    }
    let rel;
    try {
      rel = safeRelative(mod.path, `${track.id}/${mod.title || mod.id}`);
    } catch (error) {
      errors.push(error.message);
      continue;
    }
    const ext = formatFromPath(rel);
    if (!allowedExtensions.has(`.${ext}`)) {
      errors.push(`${rel}: unsupported revision format .${ext}`);
      continue;
    }
    const absolute = path.resolve(repoRoot, rel);
    const relativeCheck = path.relative(repoRoot, absolute);
    if (relativeCheck.startsWith("..") || path.isAbsolute(relativeCheck)) {
      errors.push(`${rel}: path escapes repository`);
      continue;
    }
    let content;
    try {
      content = await fs.readFile(absolute, "utf8");
    } catch {
      errors.push(`${rel}: required revision content is missing or unreadable`);
      continue;
    }
    const revisionId = `${track.id}-${slug(rel.replace(/\.(md|jsx|js)$/i, ""))}`;
    if (usedIds.has(revisionId)) {
      errors.push(`${rel}: duplicate revision id ${revisionId}`);
      continue;
    }
    usedIds.add(revisionId);
    const contentFile = `${revisionId}.${ext}`;
    await fs.writeFile(path.join(outputDir, contentFile), content, "utf8");
    copied.add(contentFile);
    const lowContent = ext === "md" ? content.toLowerCase() : "";
    const scaffold =
      lowContent.includes("use the listed source files for exact examples") ||
      lowContent.includes("source material listed below") ||
      lowContent.includes("common mistakes and debugging");
    const baseStatus = String(mod.status || "Available").toLowerCase();
    const coverage = scaffold
      ? "partial"
      : baseStatus.includes("missing")
        ? "missing"
        : "available";
    const moduleId =
      track.id === "javascript"
        ? revisionId
        : slug(String(mod.id || mod.title || revisionId));
    const moduleTitle =
      track.id === "javascript"
        ? titleFromPath(rel)
        : String(mod.title || mod.id || "Untitled module");
    const guideTitle =
      track.id === "javascript"
        ? titleFromPath(rel)
        : humanizeTitle(moduleTitle);
    const guideTopic = guideTitle;
    const learningGuide = guides[track.id]?.[canonicalTopic(guideTopic)];
    if (!learningGuide) {
      errors.push(
        `${track.id}/${guideTopic}: simple Hinglish guide is missing`,
      );
      continue;
    }
    const sourceFiles = Array.isArray(mod.sourceFiles)
      ? mod.sourceFiles
          .filter(
            (f) =>
              typeof f === "string" &&
              !/(^|\/)(\.env[^/]*|node_modules|\.git)(\/|$)/i.test(
                f.replaceAll("\\", "/"),
              ),
          )
          .map((f) => f.replaceAll("\\", "/"))
      : [];
    const sourceExamples = await loadSourceExamples(
      track.id,
      rel,
      guideTitle,
      sourceFiles,
    );
    const revision = {
      id: revisionId,
      title:
        ext === "jsx" || /^revision\.md$/i.test(path.posix.basename(rel))
          ? guideTitle
          : titleFromPath(rel) || guideTitle,
      format: ext,
      contentUrl: `/content/${contentFile}`,
      sourcePath: rel,
      status: coverage,
      originalStatus: mod.status || "Available",
      sourceFiles,
      sourceExamples,
      learningGuide,
    };
    revisions.push(revision);
    const moduleEntry = {
      id: moduleId,
      title: moduleTitle,
      path: sourceModulePath(track.id, mod),
      status: coverage,
      revisionIds: [revisionId],
      sourceFiles,
      sourceExamples,
      learningGuide,
      order: modules.length + 1,
    };
    modules.push(moduleEntry);
    const extraDemos =
      track.id === "react" || track.id === "javascript"
        ? []
        : sourceFiles.filter(
            (file) =>
              /\.(js)$/i.test(file) &&
              /(revision|buffer.*stream|task-manager)/i.test(
                path.posix.basename(file),
              ) &&
              file !== rel,
          );
    for (const demoPath of extraDemos) {
      const demoAbsolute = path.resolve(repoRoot, demoPath);
      const demoCheck = path.relative(repoRoot, demoAbsolute);
      if (demoCheck.startsWith("..") || path.isAbsolute(demoCheck)) {
        errors.push(`${demoPath}: path escapes repository`);
        continue;
      }
      let demoContent;
      try {
        demoContent = await fs.readFile(demoAbsolute, "utf8");
      } catch {
        errors.push(
          `${demoPath}: referenced JavaScript revision is missing or unreadable`,
        );
        continue;
      }
      const demoId = `${track.id}-${slug(demoPath.replace(/\.js$/i, ""))}`;
      if (usedIds.has(demoId)) continue;
      usedIds.add(demoId);
      const demoFile = `${demoId}.js`;
      await fs.writeFile(path.join(outputDir, demoFile), demoContent, "utf8");
      copied.add(demoFile);
      revisions.push({
        id: demoId,
        title: titleFromPath(demoPath),
        format: "js",
        contentUrl: `/content/${demoFile}`,
        sourcePath: demoPath,
        status: "available",
        originalStatus: "Source demonstration",
        sourceFiles: [demoPath],
        trackId: track.id,
        trackTitle: track.title,
        module: moduleEntry,
      });
      moduleEntry.revisionIds.push(demoId);
    }
  }
  normalizedTracks.push({
    id: track.id,
    title: track.title,
    description: meta.description,
    icon: meta.icon,
    modules,
    revisions,
  });
}

if (errors.length) {
  console.error(`Content sync found ${errors.length} problem(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  const existing = await fs.readdir(outputDir);
  for (const name of existing)
    if (!copied.has(name) && name !== "index.json")
      await fs.rm(path.join(outputDir, name), { force: true });
  const index = {
    generatedAt: new Date().toISOString(),
    tracks: normalizedTracks,
  };
  await fs.writeFile(
    path.join(outputDir, "index.json"),
    JSON.stringify(index, null, 2) + "\n",
    "utf8",
  );
  const moduleCount = normalizedTracks.reduce(
    (n, t) => n + t.modules.length,
    0,
  );
  console.log(
    `Synced ${copied.size} revision documents across ${normalizedTracks.length} tracks and ${moduleCount} modules.`,
  );
}
