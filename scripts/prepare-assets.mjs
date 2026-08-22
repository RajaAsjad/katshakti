import sharp from "sharp";
import { mkdir } from "fs/promises";
import path from "path";

const assetsDir =
  "C:/Users/IT Sons/.cursor/projects/d-xampp-htdocs-katshakti/assets";
const outDir = "public/images";
await mkdir(outDir, { recursive: true });

const map = {
  logoWhite:
    "c__Users_IT_Sons_AppData_Roaming_Cursor_User_workspaceStorage_abff618b02bc8127c69c59eeaab345b9_images_noweLogo2022-973b71e1-8a2b-417e-8ff1-9d4d270fdb82.png",
  logoColor:
    "c__Users_IT_Sons_AppData_Roaming_Cursor_User_workspaceStorage_abff618b02bc8127c69c59eeaab345b9_images_11-d2cf2c48-aa7c-437c-94c5-453b11f4522f.png",
  divider:
    "c__Users_IT_Sons_AppData_Roaming_Cursor_User_workspaceStorage_abff618b02bc8127c69c59eeaab345b9_images_5-eb4169c0-3efc-4b37-99f0-1faa366c70d9.png",
  iconLotus:
    "c__Users_IT_Sons_AppData_Roaming_Cursor_User_workspaceStorage_abff618b02bc8127c69c59eeaab345b9_images_3-37460db7-8638-4bbd-b26b-44cc19c5372e.png",
  iconSpiral:
    "c__Users_IT_Sons_AppData_Roaming_Cursor_User_workspaceStorage_abff618b02bc8127c69c59eeaab345b9_images_4-93262716-ff44-4f75-87ab-7bffd2c4115c.png",
  iconHand:
    "c__Users_IT_Sons_AppData_Roaming_Cursor_User_workspaceStorage_abff618b02bc8127c69c59eeaab345b9_images_1-2ac8319d-4948-42f0-a166-af833ab36d7e.png",
  iconHeart:
    "c__Users_IT_Sons_AppData_Roaming_Cursor_User_workspaceStorage_abff618b02bc8127c69c59eeaab345b9_images_2-2891db3a-541b-43c2-a58d-e94a7d39d454.png",
  heroKat:
    "c__Users_IT_Sons_AppData_Roaming_Cursor_User_workspaceStorage_abff618b02bc8127c69c59eeaab345b9_images_7-512cfd02-48bd-4752-80cc-f768ae3f2926.png",
  howIWorkBg:
    "c__Users_IT_Sons_AppData_Roaming_Cursor_User_workspaceStorage_abff618b02bc8127c69c59eeaab345b9_images_8-5609749c-1ca6-4b15-9940-feb28bae0ed8.png",
  imagineBg:
    "c__Users_IT_Sons_AppData_Roaming_Cursor_User_workspaceStorage_abff618b02bc8127c69c59eeaab345b9_images_6-1d49b517-1731-4216-8fbb-5d60517008de.png",
  storyChild:
    "c__Users_IT_Sons_AppData_Roaming_Cursor_User_workspaceStorage_abff618b02bc8127c69c59eeaab345b9_images_10-2fc6a68e-e88d-4c90-a63b-20380d5181bb.png",
  storyAdult:
    "c__Users_IT_Sons_AppData_Roaming_Cursor_User_workspaceStorage_abff618b02bc8127c69c59eeaab345b9_images_9-93c84381-3205-47ae-8f50-3c434c81e3f8.png",
};

async function removeBlackBg(input, output) {
  const { data, info } = await sharp(input)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    if (r < 28 && g < 28 && b < 28) data[i + 3] = 0;
  }

  await sharp(data, {
    raw: { width: info.width, height: info.height, channels: 4 },
  })
    .png()
    .toFile(output);
}

const transparent = new Set([
  "logoWhite",
  "logoColor",
  "divider",
  "iconLotus",
  "iconSpiral",
  "iconHand",
  "iconHeart",
  "storyChild",
  "storyAdult",
]);

for (const [name, file] of Object.entries(map)) {
  const src = path.join(assetsDir, file);
  const dest = path.join(outDir, `${name}.png`);
  if (transparent.has(name)) await removeBlackBg(src, dest);
  else await sharp(src).png().toFile(dest);
  console.log("ok", name);
}
