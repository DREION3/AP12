// TODO: Fetch all books and use filter() to keep only the Fantasy books

const API_URL = "https://matthew-dean-brown.github.io/lifechoices_api/";

async function runLibraryTasks() {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const { authors, books, loans } = await response.json();

    const fantasyBooks = books.filter((book) => book.genre === "Fantasy");
    console.log("1. Fantasy books:", fantasyBooks);

// TODO: Use sort() to order the books by rating, highest first
    const booksByRating = [...books].sort((a, b) => b.rating - a.rating);
    console.log("2. Books sorted by rating (highest first):", booksByRating);

// TODO: Use find() to get the first book published before 1950
    const firstBookBefore1950 = books.find((book) => book.year < 1950);
    console.log("3. First book published before 1950:", firstBookBefore1950);

// TODO: Use reduce() to work out the average number of pages, rounded to one decimal place
    const totalPages = books.reduce((sum, book) => sum + book.pages, 0);
    const averagePages = Number((totalPages / books.length).toFixed(1));
    console.log("4. Average pages:", averagePages);

// TODO: Fetch the authors and add an authorName property to each book using its authorId
    const authorMap = new Map(authors.map((author) => [author.id, author.name]));
    const booksWithAuthorName = books.map((book) => ({
      ...book,
      authorName: authorMap.get(book.authorId) ?? "Unknown Author",
    }));
    console.log("5. Books with authorName:", booksWithAuthorName);

// TODO: Fetch a single the author by id (/authors/6) and use filter() on the books to list the titles
   const authorSix = authors.find((author) => author.id === 6);
    const authorSixTitles = books
      .filter((book) => book.authorId === 6)
      .map((book) => book.title);
    console.log(
      `6. Titles by ${authorSix?.name ?? "Author 6"}:`,
      authorSixTitles
    );

// TODO: Fetch the loans for one member using a query string (/loans?memberId=1) and log
    const memberOneLoans = loans.filter((loan) => loan.memberId === 1);
    console.log(
      `7. Member 1 has borrowed ${memberOneLoans.length} books:`,
      memberOneLoans
    );
  } catch (error) {
    console.error("Failed to fetch or process library data:", error);
  }
}

runLibraryTasks();
