import json
from urllib.request import Request, urlopen
from urllib.error import HTTPError, URLError

url = 'http://127.0.0.1:8000/myapp/register/'
payload = json.dumps({
    'full_name': 'Test User',
    'email': 'test@example.com',
    'password': 'password123',
    'confirm_password': 'password123'
}).encode('utf-8')
req = Request(url, data=payload, headers={'Content-Type': 'application/json'})
try:
    response = urlopen(req)
    print(response.status)
    print(response.read().decode('utf-8'))
except HTTPError as e:
    print('STATUS', e.code)
    print(e.read().decode('utf-8'))
except URLError as e:
    print('URL ERROR', e)
