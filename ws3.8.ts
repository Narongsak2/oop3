enum BookGenre {
  Action = "Action",
  Comedy = "Comedy",
  Drama = "Drama",
  SciFi = "SciFi",
}

interface Book {
  title: string;
  author: string;
  genre: BookGenre;
}

type LibraryInventory = { books: Book[] };

function printSciFiBooks(inventory: LibraryInventory) {
  console.log("--- Sci-Fi Books ---");
  inventory.books.forEach(book => {
    if (book.genre === BookGenre.SciFi) {
      console.log(`Title: ${book.title}`);
      console.log(`Author: ${book.author}`);
      console.log(`Genre: ${book.genre}`);
      console.log("-------------------");
    }
  });
}

const myLibrary: LibraryInventory = {
  books: [
    { title: "Dune", author: "Frank Herbert", genre: BookGenre.SciFi },
    { title: "The Hobbit", author: "J.R.R. Tolkien", genre: BookGenre.Action },
    { title: "Neuromancer", author: "William Gibson", genre: BookGenre.SciFi }
  ]
};

printSciFiBooks(myLibrary);