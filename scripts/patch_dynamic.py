import os

files = ['src/app/babyshower/page.tsx', 'src/app/selah/page.tsx']
for p in files:
    if os.path.exists(p):
        with open(p, 'r', encoding='utf-8') as f:
            c = f.read()
        if 'export const dynamic' not in c:
            c = "export const dynamic = 'force-dynamic';\n" + c
            with open(p, 'w', encoding='utf-8') as f:
                f.write(c)
        print(f'Patched {p}')
