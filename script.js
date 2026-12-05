let books = JSON.parse(localStorage.getItem("books")) || [];

function addBook() {
  const bookNameInput = document.getElementById("bookName");
  const authorInput = document.getElementById("author");
  const bookName = bookNameInput.value.trim();
  const author = authorInput.value.trim();

  if (!bookName || !author) {
    alert("Provide bookname and author details!");
    return;
  }

  books.push({ title: bookName, author: author, available: true });
  localStorage.setItem("books", JSON.stringify(books));

  bookNameInput.value = "";
  authorInput.value = "";
  displayBooks();
  alert("Book Added!");
}

function deleteBook(index) {
    if (index >= 0 && index < books.length) {
        alert("You are trying to delete a book!");
        let deletingBookName = books[index].title;
      console.log("Deleting file:",books[index].title);
        alert("Deleted Book: " + ${deletingBookName});
        books.splice(index, 1);
        localStorage.setItem("books", JSON.stringify(books));
        displayBooks();
    } else {
        alert("Invalid book index");
    }
}

function displayBooks(booksToShow = books) {
  const bookList = document.getElementById("bookList");
  if (!bookList) return;
  bookList.innerHTML = "";

  booksToShow.forEach((book, index) => {
    const row = document.createElement("tr");
    //row.innerHTML = `<td>${index + 1}</td><td>${book.title}</td><td>${book.author}</td><td>${book.available ? "Available" : "Issued"}</td><td><button onclick="issueBook(${index})">Issue</button> <button onclick="returnBook(${index})">Return</button></td> <td><button onclick="deleteBook(${index})">Delete</button></td>`;
    row.innerHTML = `
    <td>${index + 1}</td>
    <td>${book.title}</td>
    <td>${book.author}</td>
    <td>${book.available ? "Available" : "Issued"}</td>
    <td>
        <button onclick="issueBook(${index})">Issue</button>
        <button onclick="returnBook(${index})">Return</button>
        <button onclick="deleteBook(${index})">Delete</button>
    </td>
`;
    bookList.appendChild(row);
  });

  updateCounts();
}

function updateCounts() {
  const total = document.getElementById("totalBooks");
  const avail = document.getElementById("availableBooks");
  const issued = document.getElementById("issuedBooks");
  if (total) total.textContent = books.length;
  if (avail) avail.textContent = books.filter(b => b.available).length;
  if (issued) issued.textContent = books.filter(b => !b.available).length;
}

function issueBook(index) {
  books[index].available = false;
  localStorage.setItem("books", JSON.stringify(books));
  displayBooks();
}

function returnBook(index) {
  books[index].available = true;
  localStorage.setItem("books", JSON.stringify(books));
  displayBooks();
}

function searchBooks() {
  const val = document.getElementById("searchInput").value.toLowerCase();
  const filtered = books.filter(book => book.title.toLowerCase().includes(val) || book.author.toLowerCase().includes(val));
  displayBooks(filtered);
}

function showSection(id) {
  document.querySelectorAll(".section").forEach(s => s.classList.remove("active"));
  const el = document.getElementById(id);
  if (el) el.classList.add("active");
}

displayBooks();
