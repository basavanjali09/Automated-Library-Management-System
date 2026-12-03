let books = [];

function addBook() {
    let name = document.getElementById("bookName").value;
    let author = document.getElementById("author").value;

    if (name === "" || author === "") {
        alert("Please enter book name and author!");
        return;
    }

    books.push({
        name: name,
        author: author,
        status: "Available"
    });

    displayBooks();

    document.getElementById("bookName").value = "";
    document.getElementById("author").value = "";
}

function displayBooks() {
    let table = document.getElementById("bookList");
    table.innerHTML = "";

    books.forEach((book, index) => {
        table.innerHTML += `
            <tr>
                <td>${book.name}</td>
                <td>${book.author}</td>
                <td>${book.status}</td>
                <td>
                    <button onclick="issueBook(${index})">Issue</button>
                    <button onclick="returnBook(${index})">Return</button>
                    <button onclick="deleteBook(${index})">Delete</button>
                </td>
            </tr>
        `;
    });

    document.getElementById("totalBooks").innerText = books.length;
    document.getElementById("issuedBooks").innerText =
        books.filter(book => book.status === "Issued").length;
    document.getElementById("availableBooks").innerText =
        books.filter(book => book.status === "Available").length;
}

function issueBook(index) {
    if (books[index].status === "Issued") {
        alert("Book is already issued!");
        return;
    }

    books[index].status = "Issued";
    displayBooks();
}

function returnBook(index) {
    books[index].status = "Available";
    displayBooks();
}

function deleteBook(index) {
    books.splice(index, 1);
    displayBooks();
}
function searchBooks() {
  let input = document.getElementById("searchInput").value.toLowerCase();
  let list = document.getElementById("bookList");
  if (!list) return;
  let items = list.children;
  for (let i = 0; i < items.length; i++) {
    let text = items[i].textContent.toLowerCase();
    items[i].style.display = text.includes(input) ? "" : "none";
  }


