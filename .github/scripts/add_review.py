import json, os, re, datetime
body = os.environ.get('ISSUE_BODY', '')
sections = {}
for part in re.split(r'^### ', body, flags=re.M)[1:]:
    head, _, val = part.partition('\n')
    val = val.strip()
    if val == '_No response_':
        val = ''
    sections[head.strip()] = val
rating = int(re.search(r'[1-5]', sections.get('التقييم', '')).group(0))
entry = {
    'rating': rating,
    'name': sections.get('الاسم', '').strip()[:80],
    'role': sections.get('الصفة', '').strip()[:120],
    'text': sections.get('المراجعة', '').strip()[:2000],
    'date': datetime.date.today().isoformat(),
    'issue': int(os.environ['ISSUE_NUMBER']),
}
path = 'reviews.json'
data = json.load(open(path, encoding='utf-8'))
data = [r for r in data if r.get('issue') != entry['issue']]
data.insert(0, entry)
json.dump(data, open(path, 'w', encoding='utf-8'), ensure_ascii=False, indent=2)
print('added', entry['issue'])
