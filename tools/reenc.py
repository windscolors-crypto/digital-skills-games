"""إعادة تشفير صفحة المعلمة المحمية (t-3160b034d61f.html) بعد كل تحديث.

يفكّ تشفير الصفحة الموجودة في الذاكرة فقط (لا يكتب النسخة المفتوحة على القرص)،
ثم يحدّث ختم «آخر تحديث» وكتلة البيانات id="d" من results.html إن وُجدت،
ثم يعيد التشفير بملح ومتّجه جديدين بنفس طريقة الصفحة (PBKDF2-SHA256 250000 + AES-GCM 256).

كلمة المرور لا تُحفظ هنا أبداً: تُقرأ من متغير البيئة TEACHER_PW أو تُطلب عند التشغيل.

الاستعمال (من مجلد المستودع):
  TEACHER_PW='...' python3 tools/reenc.py "الجمعة 1/1 الساعة 6:35 ص"
  python3 tools/reenc.py "<الختم>" --src teacher.html   # تشفير ملف مصدر جاهز بدل فكّ الموجود
  python3 tools/reenc.py --check                        # فحص كلمة المرور فقط
"""
import base64, getpass, os, re, sys
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2HMAC
from cryptography.hazmat.primitives import hashes

PAGE = "t-3160b034d61f.html"
RESULTS = "results.html"
ITER = 250000
STAMP = re.compile(r"(آخر تحديث للنتائج:\s*)([^<]*)")
DBLOCK = re.compile(r'(id="d"[^>]*>)(.*?)(</)', re.S)


def key(pw, salt):
    return PBKDF2HMAC(hashes.SHA256(), 32, salt, ITER).derive(pw.encode("utf-8"))


def fields(page):
    get = lambda n: re.search(n + r'="([^"]+)"', page).group(1)
    return base64.b64decode(get("S")), base64.b64decode(get("I")), base64.b64decode(get("C"))


def decrypt(page, pw):
    s, i, c = fields(page)
    return AESGCM(key(pw, s)).decrypt(i, c, None).decode("utf-8")


def encrypt(page, pw, html):
    s, i = os.urandom(16), os.urandom(12)
    c = AESGCM(key(pw, s)).encrypt(i, html.encode("utf-8"), None)
    b = lambda x: base64.b64encode(x).decode()
    page = re.sub(r'S="[^"]+"', 'S="%s"' % b(s), page, count=1)
    page = re.sub(r'I="[^"]+"', 'I="%s"' % b(i), page, count=1)
    return re.sub(r'C="[^"]+"', lambda _: 'C="%s"' % b(c), page, count=1)


def main():
    a = sys.argv[1:]
    page = open(PAGE, encoding="utf-8").read()
    pw = os.environ.get("TEACHER_PW") or getpass.getpass("كلمة مرور صفحة المعلمة: ")
    try:
        html = decrypt(page, pw)
    except Exception:
        sys.exit("كلمة المرور غير صحيحة — لم يتغيّر شيء.")
    if "--check" in a:
        print("كلمة المرور صحيحة.", "فيها ختم" if STAMP.search(html) else "لا يوجد ختم",
              "| فيها بيانات d" if DBLOCK.search(html) else "| بلا بيانات d")
        return
    if "--src" in a:
        html = open(a[a.index("--src") + 1], encoding="utf-8").read()
    stamp = next((x for x in a if not x.startswith("--") and (a.index(x) == 0 or a[a.index(x) - 1] != "--src")), None)
    notes = []
    if stamp:
        html, n = STAMP.subn(lambda m: m.group(1) + stamp, html)
        notes.append("ختم:%d" % n)
    rm = DBLOCK.search(open(RESULTS, encoding="utf-8").read())
    if rm and DBLOCK.search(html):
        html = DBLOCK.sub(lambda m: m.group(1) + rm.group(2) + m.group(3), html, 1)
        notes.append("بيانات d من results.html")
    open(PAGE, "w", encoding="utf-8").write(encrypt(page, pw, html))
    decrypt(open(PAGE, encoding="utf-8").read(), pw)  # تحقق أن الناتج يُفتح
    print("ok", PAGE, " ".join(notes))


if __name__ == "__main__":
    main()
