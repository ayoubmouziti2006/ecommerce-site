import requests
resp = requests.post('http://127.0.0.1:5000/chat', json={'message':'pc gamer'})
print(resp.status_code, resp.text)
