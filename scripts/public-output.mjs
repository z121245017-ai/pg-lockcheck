import os from "node:os";

// Match both absolute and home-abbreviated tool output before it is persisted.
export function redactPaths(text, repo = process.cwd(), home = os.homedir()) {
  let clean = String(text).replaceAll(process.execPath, "<node>");
  const repoForms = [repo, encodeURI(repo)];
  if (repo.startsWith(home + "/"))
    repoForms.push("~" + repo.slice(home.length));
  for (const prefix of repoForms.sort((a, b) => b.length - a.length))
    clean = clean.replaceAll(prefix, "<repo>");
  return clean.replaceAll(home, "~").replaceAll(encodeURI(home), "~");
}
