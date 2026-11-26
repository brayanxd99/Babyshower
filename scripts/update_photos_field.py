import json

with open('src/data/santa_data.json', 'r', encoding='utf-8') as f:
    data = json.load(f)

for p in data['participants']:
    if 'photo' not in p:
        p['photo'] = ''

for d in data['draw']:
    if 'receiverPhoto' not in d:
        # Match receiver photo from participants
        rec = next((p for p in data['participants'] if p['id'] == d['receiverId']), None)
        d['receiverPhoto'] = rec.get('photo', '') if rec else ''

with open('src/data/santa_data.json', 'w', encoding='utf-8') as f:
    json.dump(data, f, indent=2, ensure_ascii=False)

print('Updated santa_data.json with photo and receiverPhoto fields')
