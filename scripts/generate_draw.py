import json
import random

with open('src/data/raw_responses.json', 'r', encoding='utf-8') as f:
    responses = json.load(f)

img_map = {
    'Valentina Roldan': '/gifts/valentina.jpg',
    'Angie Pulido': '/gifts/angie.jpg',
    'Sebastián': '/gifts/sebastian.jpg',
    'Samuel': '/gifts/samuel.jpg',
    'Dylan Soracá': '/gifts/dylan_sudadera.png'
}

participants = []
for r in responses:
    name = r['name']
    gift = r['gift']
    img = img_map.get(name, '')
    participants.append({
        'id': str(r['index']),
        'name': name,
        'gift': gift,
        'giftImage': img
    })

# We create a random seed so the draw is consistent and fair
random.seed(20261224)

# Generate a single derangement cycle: p[0] -> p[1] -> p[2] ... -> p[n-1] -> p[0]
shuffled = list(participants)
random.shuffle(shuffled)

# Build draw map
draw_result = []
n = len(shuffled)
for i in range(n):
    giver = shuffled[i]
    receiver = shuffled[(i + 1) % n]
    draw_result.append({
        'giverId': giver['id'],
        'giverName': giver['name'],
        'receiverId': receiver['id'],
        'receiverName': receiver['name'],
        'receiverGift': receiver['gift'],
        'receiverGiftImage': receiver['giftImage']
    })

# Save both participants list and draw
output_data = {
    'participants': participants,
    'draw': draw_result
}

with open('src/data/santa_data.json', 'w', encoding='utf-8') as f:
    json.dump(output_data, f, indent=2, ensure_ascii=False)

print(f"Generated draw for {n} participants successfully!")
for d in draw_result:
    print(f"  {d['giverName']} => {d['receiverName']} ({d['receiverGiftImage'] or 'No img'})")
