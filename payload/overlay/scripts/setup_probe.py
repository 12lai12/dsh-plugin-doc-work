import sys, os, importlib.util
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import site

if "--size" in sys.argv:
    p = site.getusersitepackages()
    t = sum(os.path.getsize(os.path.join(r, f)) for r, _, fs in os.walk(p) for f in fs) if os.path.isdir(p) else 0
    print("USER_SITE=%s" % p)
    print("USER_SITE_SIZE_MB=%.1f" % (t / 1048576.0))
    sys.exit(0)

import docwk
libs = docwk._pylibs()
if libs and libs not in sys.path:
    sys.path.insert(0, libs)
need = ["fitz", "pdf2docx", "pdfplumber", "reportlab", "docxtpl", "rapidocr"]
print("LIBSDIR=" + str(libs))
print("HAVE=" + ",".join(m for m in need if importlib.util.find_spec(m)))
