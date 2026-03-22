# Online Bookstore API

## Run locally

```bash
npm install
npm start
```

Server runs at `http://localhost:5000`.

## Rubric coverage

- Retrieve all books: `GET /books`
- Search by ISBN: `GET /books/isbn/:isbn`
- Search by author: `GET /books/author/:author`
- Search by title: `GET /books/title/:title`
- Access reviews: `GET /review/:isbn`
- Register user: `POST /customer/register`
- Login user: `POST /customer/login`
- Add/update review: `PUT /customer/auth/review/:isbn` (auth required)
- Delete review: `DELETE /customer/auth/review/:isbn` (auth required)

## Evidence files created

- `githubrepo`
- `getallbooks`
- `getbooksbyISBN`
- `getbooksbyauthor`
- `getbooksbytitle`
- `getbookreview`
- `register`
- `login`
- `reviewadded`
- `deletereview`

## Task 11 note

Axios promise/async implementations for books retrieval are in `router/general.js` under `bookApiHelpers`:
- `getAllBooks` (Promise callback style)
- `getBookByISBN` (Promise callback style)
- `getBookByAuthor` (async/await)
- `getBookByTitle` (async/await)
