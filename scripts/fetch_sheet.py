import urllib.request
import csv
import io
import json
import os

url = 'https://docs.google.com/spreadsheets/d/1oinNV04U-Aa9uyTp2wsn3pywtweUsUSQPkhUd1jolqQ/export?format=csv&gid=1773879597'
req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
with urllib.request.urlopen(req) as resp:
    data = resp.read().decode('utf-8')

reader = csv.reader(io.StringIO(data))
rows = list(reader)

clean_rows = []
for i, r in enumerate(rows):
    if i == 0 or len(r) < 3:
        continue
    timestamp = r[0].strip()
    name = r[1].strip()
    gift = r[2].strip()
    img = r[3].strip() if len(r) > 3 else ''
    clean_rows.append({
        'index': i,
        'timestamp': timestamp,
        'name': name,
        'gift': gift,
        'img': img
    })

os.makedirs('src/data', exist_ok=True)
with open('src/data/raw_responses.json', 'w', encoding='utf-8') as f:
    json.dump(clean_rows, f, indent=2, ensure_ascii=False)

print(f'Saved {len(clean_rows)} rows to src/data/raw_responses.json')
