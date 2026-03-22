$ErrorActionPreference = 'Stop'

function Save-ResultFile {
  param(
    [string]$Path,
    [string]$Command,
    [string]$Output
  )

  $content = "Command:`n$Command`n`nOutput:`n$Output`n"
  Set-Content -Path $Path -Value $content
}

$registerPayload = '{"username":"student3","password":"password123"}'
$reviewPayload = '{"review":"Review added from rubric task script."}'

Set-Content -Path 'task-register-body.json' -Value $registerPayload
Set-Content -Path 'task-review-body.json' -Value $reviewPayload

$cmd1 = 'curl.exe -s http://localhost:5000/books'
$out1 = & curl.exe -s http://localhost:5000/books
Save-ResultFile -Path 'task1-getallbooks.txt' -Command $cmd1 -Output $out1

$cmd2 = 'curl.exe -s http://localhost:5000/books/isbn/9780132350884'
$out2 = & curl.exe -s http://localhost:5000/books/isbn/9780132350884
Save-ResultFile -Path 'task2-getbooksbyISBN.txt' -Command $cmd2 -Output $out2

$cmd3 = 'curl.exe -s "http://localhost:5000/books/author/Robert%20C.%20Martin"'
$out3 = & curl.exe -s "http://localhost:5000/books/author/Robert%20C.%20Martin"
Save-ResultFile -Path 'task3-getbooksbyauthor.txt' -Command $cmd3 -Output $out3

$cmd4 = 'curl.exe -s "http://localhost:5000/books/title/Clean%20Code"'
$out4 = & curl.exe -s "http://localhost:5000/books/title/Clean%20Code"
Save-ResultFile -Path 'task4-getbooksbytitle.txt' -Command $cmd4 -Output $out4

$cmd5 = 'curl.exe -s http://localhost:5000/review/9780132350884'
$out5 = & curl.exe -s http://localhost:5000/review/9780132350884
Save-ResultFile -Path 'task5-getbookreview.txt' -Command $cmd5 -Output $out5

$cmd6 = 'curl.exe -s -X POST http://localhost:5000/customer/register -H "Content-Type: application/json" --data-binary "@task-register-body.json"'
$out6 = & curl.exe -s -X POST http://localhost:5000/customer/register -H "Content-Type: application/json" --data-binary "@task-register-body.json"
Save-ResultFile -Path 'task6-register.txt' -Command $cmd6 -Output $out6

$cmd7 = 'curl.exe -s -X POST http://localhost:5000/customer/login -H "Content-Type: application/json" --data-binary "@task-register-body.json"'
$out7 = & curl.exe -s -X POST http://localhost:5000/customer/login -H "Content-Type: application/json" --data-binary "@task-register-body.json"
Save-ResultFile -Path 'task7-login.txt' -Command $cmd7 -Output $out7

$token = ($out7 | ConvertFrom-Json).accessToken

$cmd8 = 'curl.exe -s -X PUT http://localhost:5000/customer/auth/review/9780132350884 -H "Authorization: Bearer <accessToken>" -H "Content-Type: application/json" --data-binary "@task-review-body.json"'
$out8 = & curl.exe -s -X PUT http://localhost:5000/customer/auth/review/9780132350884 -H "Authorization: Bearer $token" -H "Content-Type: application/json" --data-binary "@task-review-body.json"
Save-ResultFile -Path 'task8-reviewadded.txt' -Command $cmd8 -Output $out8

$cmd9 = 'curl.exe -s -X DELETE http://localhost:5000/customer/auth/review/9780132350884 -H "Authorization: Bearer <accessToken>"'
$out9 = & curl.exe -s -X DELETE http://localhost:5000/customer/auth/review/9780132350884 -H "Authorization: Bearer $token"
Save-ResultFile -Path 'task9-deletereview.txt' -Command $cmd9 -Output $out9

$cmd10to13 = 'node task10_13_proof.js'
$out10to13 = node task10_13_proof.js | Out-String
Save-ResultFile -Path 'task10-13-proof.txt' -Command $cmd10to13 -Output $out10to13

Set-Content -Path 'task14-github-link.txt' -Value "Project GitHub Link:`n<PASTE_YOUR_GITHUB_REPO_URL_HERE>`n"
Remove-Item -Path 'task-register-body.json','task-review-body.json' -ErrorAction SilentlyContinue
Write-Output 'Generated task1-task14 proof files.'
