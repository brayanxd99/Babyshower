import json

with open('src/data/santa_data.json', 'r', encoding='utf-8') as f:
    data = json.load(f)

photo_map = {
    'Samuel': '/participants/samuel.jpg',
    'Yohana Granados': '/participants/yohana_granados.jpg',
    'Alex Soracá': '/participants/alex_soraca.jpg',
    'Angie Pulido': '/participants/angie_pulido.jpg',
    'Nelsy granados': '/participants/nelsy_granados.jpg',
    'Alexandra pulido': '/participants/alexandra_pulido.jpg',
    'Valentina Roldan': '/participants/valentina_roldan.jpg'
}

# Update in participants
for p in data['participants']:
    name = p['name'].strip()
    if name in photo_map:
        p['photo'] = photo_map[name]
        print(f"Set photo for participant {name}: {p['photo']}")

# Update in draw
for d in data['draw']:
    rec_name = d['receiverName'].strip()
    if rec_name in photo_map:
        d['receiverPhoto'] = photo_map[rec_name]
        print(f"Set receiverPhoto for {d['giverName']} -> {rec_name}: {d['receiverPhoto']}")

with open('src/data/santa_data.json', 'w', encoding='utf-8') as f:
    json.dump(data, f, indent=2, ensure_ascii=False)

print('Updated santa_data.json successfully!')
