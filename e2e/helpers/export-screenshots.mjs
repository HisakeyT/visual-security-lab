import { readdir, mkdir, copyFile } from 'node:fs/promises';
import { join } from 'node:path';
const root = 'test-results';
const mapping = ['authentication','authorization','idor','brute','sql','web'];
for (const dir of await readdir(root, { withFileTypes: true })) {
  if (!dir.isDirectory()) continue;
  const files = await readdir(join(root, dir.name));
  const id = mapping.find(key => dir.name.includes('-' + key + '-')) ?? (files.includes('home.png') ? 'home' : files.includes('06-mobile.png') ? 'mobile' : undefined);
  if (!id) continue;
  const target = join('docs/screenshots', id);
  await mkdir(target, { recursive: true });
  for (const file of files.filter(name => /^(home|0[1-6]-[a-z]+)\.png$/.test(name))) {
    await copyFile(join(root, dir.name, file), join(target, file));
  }
}
