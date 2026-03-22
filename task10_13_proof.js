const { bookApiHelpers } = require('./router/general');

async function run() {
  try {
    const allBooks = await bookApiHelpers.getAllBooks();
    console.log('TASK10 getAllBooks using async callback function (Promise-based helper):');
    console.log(JSON.stringify(allBooks, null, 2));

    const byIsbn = await bookApiHelpers.getBookByISBN('9780132350884');
    console.log('\nTASK11 Search by ISBN using Promises:');
    console.log(JSON.stringify(byIsbn, null, 2));

    const byAuthor = await bookApiHelpers.getBookByAuthor('Robert C. Martin');
    console.log('\nTASK12 Search by Author:');
    console.log(JSON.stringify(byAuthor, null, 2));

    const byTitle = await bookApiHelpers.getBookByTitle('Clean Code');
    console.log('\nTASK13 Search by title:');
    console.log(JSON.stringify(byTitle, null, 2));
  } catch (error) {
    const payload = error.response?.data || error.message;
    console.error('Error while running Task 10-13 proof:', payload);
    process.exitCode = 1;
  }
}

run();
