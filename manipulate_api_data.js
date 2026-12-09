const API_URL = "https://matthew-dean-brown.github.io/lifechoices_api/";

async function runLibraryTasks() {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const { authors, books, loans } = await response.json();

    // 1. Filter to keep only Fantasy books
    const fantasyBooks = books.filter((book) => book.genre === "Fantasy");
    console.log("1. Fantasy books:", fantasyBooks);

    // 2. Sort books by rating, highest first (shallow copy avoids mutating `books`)
    const booksByRating = [...books].sort((a, b) => b.rating - a.rating);
    console.log("2. Books sorted by rating (highest first):", booksByRating);

    // 3. Find the first book published before 1950
    const firstBookBefore1950 = books.find((book) => book.year < 1950);
    console.log("3. First book published before 1950:", firstBookBefore1950);

    // 4. Calculate average number of pages, rounded to one decimal place
    const totalPages = books.reduce((sum, book) => sum + book.pages, 0);
    const averagePages = Number((totalPages / books.length).toFixed(1));
    console.log("4. Average pages:", averagePages);

    // 5. Add an authorName property to each book using its authorId
    const authorMap = new Map(authors.map((author) => [author.id, author.name]));
    const booksWithAuthorName = books.map((book) => ({
      ...book,
      authorName: authorMap.get(book.authorId) ?? "Unknown Author",
    }));
    console.log("5. Books with authorName:", booksWithAuthorName);

    // 6. Get author with id 6 and list the titles they wrote
    const authorSix = authors.find((author) => author.id === 6);
    const authorSixTitles = books
      .filter((book) => book.authorId === 6)
      .map((book) => book.title);
    console.log(
      `6. Titles by ${authorSix?.name ?? "Author 6"}:`,
      authorSixTitles
    );

    // 7. Get loans for memberId = 1 and log how many books they have borrowed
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