const myLibrary = [
  {
    title: "The Metamorphosis",
    author: "Franz Kafka",
    pages: 70,
    read: false,
  },
  {
    title: "Heart of Darkness",
    author: "Joseph Conrad",
    pages: 80,
    read: false,
  },
  {
    title: "Divergent",
    author: "Veronica Roth",
    pages: 489,
    read: false,
  },
  {
    title: "Catch-22",
    author: "Joseph Heller",
    pages: 519,
    read: false,
  },
  {
    title: "All the Light We Cannot See",
    author: "Anthony Doerr",
    pages: 531,
    read: false,
  },
  {
    title: "The Book Thief",
    author: "Markus Zusak",
    pages: 584,
    read: false,
  },
  {
    title: "Jane Eyre",
    author: "Charlotte Brontë",
    pages: 590,
    read: false,
  },
  {
    title: "Crime and Punishment",
    author: "Fyodor Dostoyevsky",
    pages: 656,
    read: false,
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
