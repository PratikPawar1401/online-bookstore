Command:
curl.exe -s -X POST http://localhost:5000/customer/login -H "Content-Type: application/json" -d "{\"username\":\"student2\",\"password\":\"password123\"}"

Output:
{"message":"User successfully logged in","accessToken":"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZSI6InN0dWRlbnQyIiwiaWF0IjoxNzc0MTg1NzE3LCJleHAiOjE3NzQxODkzMTd9.XxJqlvkAhIfIlx4_DnqH3mSd3xXRLJ7tx78dcoghDEc"}

