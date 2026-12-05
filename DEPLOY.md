# نشر الموقع على GitHub Pages + ربطه بنظام التحديث

> المُنشَر فعليًا: **<https://mohammedaldulaimi7.github.io/>**
> المستودع: **<https://github.com/mohammedaldulaimi7/mohammedaldulaimi7.github.io>**

> ⚠️ **تغيير اسم المستخدم (2026-12-06):** كان الحساب `mhmdsbhan2007-prog`
> وأُعيدت تسميته إلى `mohammedaldulaimi7`. معه أُعيد تسمية المستودع إلى
> `mohammedaldulaimi7.github.io` (اسم المستودع **يجب** أن يطابق اسم الحساب
> وإلا يُنشر الموقع على مسار فرعي بدل الجذر). **GitHub لا يحوّل روابط
> GitHub Pages** — الرابط القديم صار 404 نهائيًا.

## ملفات الموقع
| الملف | الوصف |
|---|---|
| `index.html` · `style.css` · `app.js` | الصفحة ثنائية اللغة (عربي/إنجليزي) مع تبديل واتجاه RTL/LTR |
| `favicon.svg` | أيقونة الموقع |
| `screenshots/` | لقطات شاشة التطبيق |
| `update.json` | **يقرأه نظام التحديث داخل التطبيق** (يقارن `versionCode`) |
| `app.apk` | ملف تثبيت أندرويد — **تنسخه بنفسك قبل الرفع** |
| `ItsTimeToPray.msix` | **ليس هنا** — نسخة ويندوز تُنشر على GitHub Releases (انظر «نشر نسخة ويندوز») |

> ⚠️ حد GitHub لملف واحد = **100 م.ب**. الـAPK (~36 م.ب) مقبول، لكن MSIX
> (~119 م.ب) **سيُرفض** — لذلك تُنشر نسخة ويندوز على **GitHub Releases**
> (حدّه 2 ج.ب) برابط ثابت لا يتغيّر بين الإصدارات — انظر «نشر نسخة ويندوز».

## كيفية الرفع (بعد أي تغيير)
افتح موجّه الأوامر في مجلد `site` ونفّذ:

```powershell
cd D:\dev\its_time_to_pray\site
git add -A
git commit -m "وصف التغيير"
git push
```

تُعيد GitHub بناء الصفحة خلال **دقيقة تقريبًا**. الحالة:
```powershell
gh api repos/mohammedaldulaimi7/mohammedaldulaimi7.github.io/pages
```
- `status: building` ← انتظر · `status: built` ← الجاهز.

> أول إعداد تم مرة واحدة: `gh api -X POST repos/<owner>/<repo>/pages`
> بمصدر `branch=master` و`path=/`. التفعيل متاح أيضًا من إعدادات المستودع
> ← **Pages** ← **Source: Deploy from a branch**.

## قبل النشر: انسخ ملفات التحميل
- انسخ ملف الـAPK الناتج من البناء إلى مجلد الموقع **باسم `app.apk`**
  (نفس الاسم الذي يقرأه النظام):
  ```
  src\ItsTimeToPray.App\bin\Release\net10.0-android\publish\com.itstimetopray.app-Signed.apk
  ```
- تأكد من الإصدار قبل الرفع:
  ```powershell
  D:\dev\android-sdk\build-tools\36.0.0\aapt2.exe dump badging site\app.apk
  ```
  يجب أن يطابق `versionCode` في `update.json`.

## ربط التطبيق بنظام التحديث
1. افتح `src/ItsTimeToPray.App/Services/UpdateService.cs`.
2. غيّر السطر:
   ```csharp
   private const string SiteBase = "https://mohammedaldulaimi7.github.io";
   ```
3. أعد بناء التطبيق وثبّته.
   - قبل تغيير القيمة يبقى النظام **معطّلًا تمامًا** (لا شبكة ولا نوافذ) — آمن.

## كيف يعمل نظام التحديث (أندرويد فقط)
- يفحص الموقع مرة كل **24 ساعة** عند فتح الصفحة الرئيسية.
- يقرأ `update.json` ويقارن `versionCode` بالإصدار المثبّت.
- عند توفر إصدار أحدث: حوار «يتوفر تحديث» ← تنزيل `app.apk` مع شريط تقدم ← فتح مثبّت النظام.

## عند كل إصدار جديد
1. ارفع `ApplicationVersion` في `ItsTimeToPray.App.csproj`.
2. ابني:
   ```powershell
   D:\dev\dotnet\dotnet.exe publish src\ItsTimeToPray.App\ItsTimeToPray.App.csproj -f net10.0-android -c Release
   ```
3. انسخ الـAPK إلى `site\app.apk` وحدّث `update.json`:
   ```json
   { "versionCode": 40, "versionName": "1.0.40", "apkUrl": "app.apk",
     "mandatory": false, "notes": { "ar": "…", "en": "…" } }
   ```
4. `git add -A` ← `commit` ← `push`.
5. ثبّت الإصدار الجديد يدويًا على الهاتف مرة واحدة، ثم تعمل التحديثات تلقائيًا.

## نشر نسخة ويندوز (MSIX)
الملف **~119 م.ب** ⇒ **لا يدخل GitHub Pages** (حدّه 100 م.ب). يُنشر على
**GitHub Releases** (حدّه 2 ج.ب) برابط ثابت لا يتغيّر بين الإصدارات:

**رابط التحميل الثابت — لا يحتاج تعديلًا أبدًا:**
```
https://github.com/mohammedaldulaimi7/mohammedaldulaimi7.github.io/releases/latest/download/ItsTimeToPray.msix
```

الخطوات بعد كل إصدار:
1. **بوابة تلوّث الإصدار (إلزامية):** احذف مجلد `resizetizer` قبل البناء، وإلا
   خرجت الحزمة بإصدار قديم:
   ```powershell
   Remove-Item src\ItsTimeToPray.App\obj\Release\net10.0-windows10.0.19041.0\win-x64\resizetizer -Recurse -Force
   ```
2. ابنِ الحزمة:
   ```powershell
   D:\dev\dotnet\dotnet.exe publish src\ItsTimeToPray.App -f net10.0-windows10.0.19041.0 -c Release
   ```
   الناتج: `src\ItsTimeToPray.App\AppPackages\ItsTimeToPray.App_1.0.0.X_Test\ItsTimeToPray.App_1.0.0.X_x64.msix`
3. ارفعه **باسم الثابت** `ItsTimeToPray.msix` (لا اسمه المرقّم — الاسم الثابت
   هو ما يجعل الرابط أعلاه يعمل دائمًا):
   ```powershell
   $gh   = "C:\Program Files\GitHub CLI\gh.exe"
   $repo = "mohammedaldulaimi7/mohammedaldulaimi7.github.io"
   Copy-Item <مسار-الحزمة-المرقّمة> "$env:TEMP\ItsTimeToPray.msix" -Force
   & $gh release upload v41 "$env:TEMP\ItsTimeToPray.msix" --repo $repo --clobber
   ```
   - إن كان الإصدار جديدًا فأول مرة: `& $gh release create v41 <الملف> --repo $repo --title "v41" --notes "..."`

> **الدرس (2026-12-06):** رابط `ItsTimeToPray.msix` داخل الموقع كان يُرجع
> **404** لأن الملف لم يُرفع قط (كان أصلًا فوق حدّ Pages) — وهو سبب بلاغ
> «نسخة ويندوز 404».

## ملاحظات
- **HTTPS** مضمون على GitHub Pages (مطلوب لنظام التحديث).
- تُحفظ لغة الزائر في متصفحه تلقائيًا (`localStorage`).
- النسخة المثبّتة قديمة تحمل الرابط Placeholder ⇒ **لا تفحص أصلًا**؛ ثبّت v40
  يدويًا من الموقع أول مرة.
- **بديل:** Netlify (حساب `mohammed-sabhan` مسجّل) — سحب وإفلات عبر
  <https://app.netlify.com/drop>. أداة سطر الأوامر `netlify-cli` معطّلة على
  Node v26، لذا يُفضّل GitHub Pages أو السحب والمتابعة من المتصفح.
