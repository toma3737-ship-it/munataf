# مُنْعَطَف — Magazine starter

Arabic RTL independent literary magazine. Static public pages + Cloudflare Pages Functions + D1.

## Current implementation
- Arabic responsive home, archive, article, about, copyright, privacy and 404 pages.
- D1 schema for posts, literary types, topics and many-to-many post/topic relationships.
- Public API for published posts and admin API for creating, editing and deleting posts.
- Password login with PBKDF2 hash and signed HttpOnly session cookie.
- Admin dashboard for posts, types and topics.
- Draft/published status, featured flag, archive filters and article pages.

## Important limitations of this first build
- The cover image field currently accepts an image URL. Direct image uploads and Cloudflare R2 integration are not implemented yet.
- The editor is a plain text editor preserving line breaks, not a full rich-text editor. It is intentionally simple in this first runnable build.
- Auto-save, revision history, scheduled publishing, export/restore automation, and automatic backups are not implemented yet.
- A normal website cannot reliably block screenshots or prevent copying by determined visitors. The article page only applies basic copy deterrence; this is not DRM and can be bypassed.
- The privacy and copyright pages are starter text and should be reviewed and customized before public launch.

## Requirements
- Node.js (for generating the password hash)
- A Cloudflare account
- Wrangler CLI: `npm install -g wrangler`

## 1. Create D1 database

```bash
wrangler login
wrangler d1 create munataf-db
```

Copy the returned database ID into `wrangler.toml` replacing `REPLACE_WITH_YOUR_D1_DATABASE_ID`.

Apply the schema:

```bash
wrangler d1 migrations apply munataf-db --remote
```

## 2. Set administrator secrets

Choose a strong unique password of at least 14 characters. Generate its PBKDF2 hash locally:

```bash
node scripts/hash-password.mjs 'YOUR_LONG_UNIQUE_PASSWORD'
```

Copy the resulting `salt:hash` string, then set it as a Cloudflare secret:

```bash
wrangler pages secret put ADMIN_PASSWORD_HASH
```

When prompted, paste the hash. Then create a long random session secret and store it:

```bash
wrangler pages secret put SESSION_SECRET
```

Paste a randomly generated secret of at least 32 random bytes. Do not commit either secret to GitHub.

## 3. Local preview

```bash
npm install -D wrangler
npx wrangler pages dev . --d1=DB:munataf-db
```

For local development, create `.dev.vars` (never commit it) with:

```text
ADMIN_PASSWORD_HASH="salt:hash"
SESSION_SECRET="a-long-random-secret"
```

## 4. Deploy

Push this folder to a GitHub repository. In Cloudflare Pages, create a project connected to that repository. Set the build output directory to `.` and no build command is required for the static starter. Add the D1 binding named `DB` in Pages settings, pointing to `munataf-db`. Add the `ADMIN_PASSWORD_HASH` and `SESSION_SECRET` secrets in the Pages project settings. Deploy.

## 5. Admin

Open `/admin.html`, sign in with the password you configured, and create a post. The public home and archive read only published posts.

## Before public launch

- Add direct R2 uploads and configure allowed image types/size limits.
- Add a proper rich text editor with safe HTML sanitization and distinct poetry formatting.
- Add automatic save and revision history.
- Configure backups and test restoration; D1 backups and export are operational responsibilities.
- Review copyright/privacy text and add a real contact method.
- Test on Android and desktop, including Arabic shaping and long-form reading.
- Configure canonical URL, sitemap.xml and robots.txt for the final domain.


## واجهة مُنْعَطَف — لوحة الألوان المنقحة
اعتمد هذا الإصدار مزيج Soft Blue + Dusty Pink: الأزرق #8DB4D6 ودرجاته #D6E6F2 و#F2F7FB، والوردي #D7B1B7 و#EAC5CC، مع نص فحمي #34343A ورمادي #6F6F6F. تمت إعادة بناء هذا الإصدار انطلاقًا من ملفات الأساس الأصلية؛ ملفات وظائف المنشورات والأرشيف والإدارة وواجهات API لم تُعدّل لإضافة القائمة الجانبية.
