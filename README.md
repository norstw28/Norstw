# Norstw — บันทึกโพย 2 ตัว บน/ล่าง

เว็บแอปไฟล์เดียว (ออฟไลน์ เก็บข้อมูลในเครื่อง) ห่อเป็น APK ด้วย Capacitor 7

| ตำแหน่ง | คืออะไร |
| --- | --- |
| `www/` | ตัวแอปจริง (`index.html`, `sw.js`, `manifest.webmanifest`, ไอคอน) = `webDir` |
| `tests/`, `core3.*` | เทสต์ตรรกะ (`npm test` ผ่าน 48 + 48 ข้อ) |
| `docs/` | ข้อกำหนด (`SPEC.md`), รายการทดสอบ, แบบร่าง 3 ตัว |
| `.github/workflows/build-apk.yml` | CI: รัน `npm test` → `cap add/sync android` → `gradlew assembleDebug` → Release `apk-<run>` |

- เริ่มใช้งาน / ติดตั้ง APK บนมือถือ: ดู `README-TH.md`
- คำสั่งให้ Copilot ทำงานต่อ: ดู `COPILOT_PROMPT.md`
- กติกาถาวรของโปรเจกต์: `.github/copilot-instructions.md`

```bash
npm install
npm test        # ตรรกะ 2 ตัว (48 ข้อ) + 3 ตัว (48 ข้อ)
```
