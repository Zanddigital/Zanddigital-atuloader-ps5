# ZAND DIGITAL — PS5 WebKit Autoloader

نسخه اختصاصی فروشگاه زند دیجیتال از پروژه PS5 WebKit Autoloader

**هدف پشتیبانی اعلام‌شده در پروژه مرجع:** فریمورهای PS5 نسخه 3.00 تا 13.60. این بازه تا زمان ساخت و آزمایش نسخه نهایی روی کنسول، تضمین سازگاری این مخزن محسوب نمی‌شود.

## وضعیت پروژه

این مخزن برای توسعه مستقل نسخه ZAND DIGITAL ساخته شده است. مخزن‌های دیگر Zanddigital مربوط به PS4 و PS5 فریمورهای بالاتر از 14 هستند و در این پروژه تغییر داده نمی‌شوند.

- برند: **ZAND DIGITAL**
- نام فارسی: **فروشگاه زند دیجیتال**
- پروژه مرجع: [itsPLK/ps5-webkit-autoloader](https://github.com/itsPLK/ps5-webkit-autoloader)
- مجوز پروژه مرجع: GPL-3.0

## دانلود نسخه آزمایشی 0.9.3

> این فایل‌ها خروجی موفق GitHub Actions از شاخه `fix/zanddigital-atuloader-branding` هستند؛ هنوز Release رسمی و تگ انتشار `v0.9.3` ساخته نشده است. پیش از انتشار نهایی، تست سخت‌افزاری روی کنسول واقعی لازم است.

- [دریافت بسته ELF از بخش Artifacts در GitHub Actions](https://github.com/Zanddigital/Zanddigital-atuloader-ps5/actions/runs/52499628726) — پس از ورود به GitHub، در بخش Artifacts بسته `zand-autoloader-linux` را دانلود کنید. فایل نصب‌شونده داخل ZIP با نام `zand-digital-autoloader-installer_v0.9.3-dev-20261229101938.elf` است.
- [دریافت بسته Windows EXE از بخش Artifacts در GitHub Actions](https://github.com/Zanddigital/Zanddigital-atuloader-ps5/actions/runs/52499628726) — بسته `zand-autoloader-windows` را از بخش Artifacts دانلود کنید.
- [مشاهده اجرای Build و همه فایل‌ها در GitHub Actions](https://github.com/Zanddigital/Zanddigital-atuloader-ps5/actions/runs/52499628726)

**وضعیت ساخت:** هر دو Job مربوط به Linux و Windows موفق شده‌اند و تست‌های خودکار پروژه نیز در Job لینوکس با موفقیت اجرا شده‌اند.  
**اعتبار لینک Artifactها:** تا 2027-01-05 (UTC).

## اصول توسعه

1. منطق exploit، زنجیره اجرا، نصب‌کننده ELF و فایل‌های اجرایی بدون بررسی و تست تغییر نمی‌کنند.
2. تغییرات برندینگ ابتدا در رابط کاربری و دارایی‌های گرافیکی انجام می‌شوند.
3. اعتبار سازگاری هر فریمور فقط پس از بررسی سورس، ساخت موفق و آزمایش عملی اعلام خواهد شد.
4. مجوز GPL-3.0 و انتساب نویسندگان و وابستگی‌های پروژه مرجع حفظ می‌شود.
5. این مخزن مستقل است و هیچ فایل یا تنظیمی از مخزن‌های دیگر Zanddigital را تغییر نمی‌دهد.

## اطلاعیه مسئولیت استفاده

مسئولیت استفاده از این ابزار، اجرای اکسپلویت و هرگونه تغییر نرم‌افزاری روی کنسول بر عهده کاربر است. فروشگاه زند دیجیتال صرفاً این ابزار را ارائه می‌کند و مسئولیتی در قبال خرابی احتمالی کنسول، از دست رفتن اطلاعات، محدودیت یا مسدود شدن حساب و کنسول، یا سایر پیامدهای استفاده نادرست و خارج از دستورالعمل ندارد. پیش از استفاده، از اطلاعات مهم خود نسخه پشتیبان تهیه کنید.

راه‌های ارتباطی رسمی فروشگاه:

- Instagram: https://instagram.com/zand_digital
- YouTube: https://youtube.com/@zand_digital
- Telegram: https://t.me/zand_digital

## برنامه کار

- [x] checkout بازگشتی submoduleها در اجرای موفق GitHub Actions
- [x] افزودن هویت بصری ZAND DIGITAL به آیکون و رابط نصب
- [x] ساخت موفق installer ELF، میزبان Python و میزبان Windows EXE در GitHub Actions
- [x] افزودن محافظ اجرای مجدد پیش از بارگذاری Wobkot؛ مشترک بین صفحهٔ Tile و میزبان PC
- [x] نسخهٔ 0.9.5: حذف بررسی HTTP/Fetch نامطمئن در مرورگر و اتکا به بررسی TCP بومی پورت 9021 پیش از اجرای exploit؛ تأیید سخت‌افزاری هنوز لازم است
- [ ] اجرای CI و ساخت ELF/EXE نسخهٔ 0.9.5
- [ ] آزمایش نصب و اجرای اصلاح روی کنسول واقعی؛ هنوز انجام نشده
- [ ] آزمایش نصب، اجرای آفلاین و payload loading روی کنسول‌های واقعی (هنوز انجام نشده)

## English

An independent ZAND DIGITAL-branded adaptation of the upstream PS5 WebKit Autoloader. The upstream project documents support for PS5 firmware 3.00–13.60. Compatibility of this fork must be verified by building and testing the resulting artifacts; branding alone does not establish firmware support.

Upstream project and credits: https://github.com/itsPLK/ps5-webkit-autoloader  
License: GPL-3.0 (upstream license and all required notices must be retained).

This repository is separate from all other Zanddigital PS4 and PS5 projects. Branding assets are original ZAND DIGITAL adaptations; exploit/payload code and upstream notices remain attributed to their original authors.
