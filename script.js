const myLibrary = [
  {
    title: "The Metamorphosis",
    author: "Franz Kafka",
    pages: 70,
  },
  {
    title: "Heart of Darkness",
    author: "Joseph Conrad",
    pages: 80,
  },
  {
    title: "Divergent",
    author: "Veronica Roth",
    pages: 489,
  },
  {
    title: "Catch-22",
    author: "Joseph Heller",
    pages: 519,
  },
  {
    title: "All the Light We Cannot See",
    author: "Anthony Doerr",
    pages: 531,
  },
  {
    title: "The Book Thief",
    author: "Markus Zusak",
    pages: 584,
  },
  {
    title: "Jane Eyre",
    author: "Charlotte Brontë",
    pages: 590,
  },
  {
    title: "Crime and Punishment",
    author: "Fyodor Dostoyevsky",
    pages: 656,
  },
];

function Book(title, author, pages) {
  this.id = crypto.randomUUID();
  this.title = title;
  this.author = author;
  this.pages = pages;
}

function addBookToLibrary(title, author, pages) {
  myLibrary.push(new Book(title, author, pages));
}
