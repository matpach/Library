const myLibrary = [];
const libraryDiv = document.getElementById("library");

function Book(title, author, pages, read) {
  this.id = crypto.randomUUID();
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = read;
}

Book.prototype.toggleRead = function() {
  this.read = !this.read;
};

function addBookToLibrary(title, author, pages, read) {
  const newBook = new Book(title, author, pages, read);
  myLibrary.push(newBook);
}

function displayBooks() {
  libraryDiv.innerHTML = "";

  for (const book of myLibrary) {
    const card = document.createElement("div");
    card.classList.add("book-card");
    card.dataset.id = book.id;

    const title = document.createElement("h3");
    title.textContent = book.title;

    const author = document.createElement("p");
    author.textContent = `Author: ${book.author}`;

    const pages = document.createElement("p");
    pages.textContent = `Pages: ${book.pages}`;

    const read = document.createElement("p");
    read.textContent = book.read ? "Read" : "Not read yet";

    const toggleBtn = document.createElement("button");
    toggleBtn.textContent = "Toggle Read";
    toggleBtn.classList.add("toggle-btn");
    toggleBtn.dataset.id = book.id;

    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove";
    removeBtn.classList.add("remove-btn");
    removeBtn.dataset.id = book.id;

    card.append(title, author, pages, read, toggleBtn, removeBtn);
    libraryDiv.appendChild(card);
  }
}

addBookToLibrary("The Hobbit", "J.R.R. Tolkien", 295, false);
addBookToLibrary("1984", "George Orwell", 328, true);

displayBooks();

const newBookBtn = document.getElementById("new-book-btn");
const dialog = document.getElementById("book-dialog");
const form = document.getElementById("book-form");
const cancelBtn = document.getElementById("cancel-btn");

newBookBtn.addEventListener("click", () => {
  dialog.showModal();
});

cancelBtn.addEventListener("click", () => {
  dialog.close();
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = document.getElementById("title").value;
  const author = document.getElementById("author").value;
  const pages = Number(document.getElementById("pages").value);
  const read = document.getElementById("read").checked;

  addBookToLibrary(title, author, pages, read);
  displayBooks();

  form.reset();
  dialog.close();
});

libraryDiv.addEventListener("click", (event) => {
  const toggleBtn = event.target.closest(".toggle-btn");
  if (toggleBtn) {
    const id = toggleBtn.dataset.id;
    const book = myLibrary.find(b => b.id === id);
    book.toggleRead();
    displayBooks();
    return;
  }

  const removeBtn = event.target.closest(".remove-btn");
  if (!removeBtn) return;

  const id = removeBtn.dataset.id;
  const index = myLibrary.findIndex(book => book.id === id);

  if (index !== -1) {
    myLibrary.splice(index, 1);
    displayBooks();
  }
});
