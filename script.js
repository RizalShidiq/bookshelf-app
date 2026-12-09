document.addEventListener("DOMContentLoaded", function () {
  const books = [];
  const RENDER_EVENT = "render-book";
  const SAVED_EVENT = "saved-book";
  const STORAGE_KEY = "BOOKSHELF_APPS";

  const inputBookForm = document.getElementById("inputBook");
  const searchBookForm = document.getElementById("searchBook");
  const searchBookTitle = document.getElementById("searchBookTitle");

  function isStorageExist() {
    if (typeof Storage === "undefined") {
      alert("Browser kamu tidak mendukung local storage");
      return false;
    }
    return true;
  }

  function generateId() {
    return +new Date();
  }

  function generateBookObject(id, title, author, year, isComplete) {
    return {
      id,
      title,
      author,
      year: parseInt(year),
      isComplete,
    };
  }

  function findBook(bookId) {
    for (const bookItem of books) {
      if (bookItem.id === bookId) {
        return bookItem;
      }
    }
    return null;
  }

  function findBookIndex(bookId) {
    for (const index in books) {
      if (books[index].id === bookId) {
        return index;
      }
    }
    return -1;
  }

  function saveData() {
    if (isStorageExist()) {
      const parsed = JSON.stringify(books);
      localStorage.setItem(STORAGE_KEY, parsed);
      document.dispatchEvent(new Event(SAVED_EVENT));
    }
  }

  function loadDataFromStorage() {
    const serializedData = localStorage.getItem(STORAGE_KEY);
    let data = JSON.parse(serializedData);

    if (data !== null) {
      for (const book of data) {
        books.push(book);
      }
    }

    document.dispatchEvent(new Event(RENDER_EVENT));
  }

  function makeBookElement(bookObject) {
    const bookTitle = document.createElement("h3");
    bookTitle.innerText = bookObject.title;

    const bookAuthor = document.createElement("p");
    bookAuthor.innerText = `Penulis: ${bookObject.author}`;

    const bookYear = document.createElement("p");
    bookYear.innerText = `Tahun: ${bookObject.year}`;

    const container = document.createElement("article");
    container.classList.add("book_item");
    container.append(bookTitle, bookAuthor, bookYear);
    container.setAttribute("id", `book-${bookObject.id}`);

    const actionContainer = document.createElement("div");
    actionContainer.classList.add("action");

    const deleteButton = document.createElement("button");
    deleteButton.classList.add("red");
    deleteButton.innerText = "Hapus buku";
    deleteButton.addEventListener("click", function () {
      if (confirm("Apakah Anda yakin ingin menghapus buku ini?")) {
        removeBook(bookObject.id);
      }
    });

    if (bookObject.isComplete) {
      const undoButton = document.createElement("button");
      undoButton.classList.add("green");
      undoButton.innerText = "Belum selesai dibaca";

      undoButton.addEventListener("click", function () {
        undoBookFromCompleted(bookObject.id);
      });

      actionContainer.append(undoButton, deleteButton);
    } else {
      const checkButton = document.createElement("button");
      checkButton.classList.add("green");
      checkButton.innerText = "Selesai dibaca";

      checkButton.addEventListener("click", function () {
        addBookToCompleted(bookObject.id);
      });

      actionContainer.append(checkButton, deleteButton);
    }

    container.append(actionContainer);
    return container;
  }

  function addBook() {
    const title = document.getElementById("inputBookTitle").value;
    const author = document.getElementById("inputBookAuthor").value;
    const year = document.getElementById("inputBookYear").value;
    const isComplete = document.getElementById("inputBookIsComplete").checked;

    const generatedID = generateId();
    const bookObject = generateBookObject(
      generatedID,
      title,
      author,
      year,
      isComplete,
    );
    books.push(bookObject);

    document.dispatchEvent(new Event(RENDER_EVENT));
    saveData();
  }

  function addBookToCompleted(bookId) {
    const bookTarget = findBook(bookId);

    if (bookTarget == null) return;

    bookTarget.isComplete = true;
    document.dispatchEvent(new Event(RENDER_EVENT));
    saveData();
  }

  function removeBook(bookId) {
    const bookTarget = findBookIndex(bookId);

    if (bookTarget === -1) return;

    books.splice(bookTarget, 1);
    document.dispatchEvent(new Event(RENDER_EVENT));
    saveData();
  }

  function undoBookFromCompleted(bookId) {
    const bookTarget = findBook(bookId);

    if (bookTarget == null) return;

    bookTarget.isComplete = false;
    document.dispatchEvent(new Event(RENDER_EVENT));
    saveData();
  }

  inputBookForm.addEventListener("submit", function (event) {
    event.preventDefault();
    addBook();
    inputBookForm.reset();
  });

  searchBookForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const query = searchBookTitle.value.toLowerCase().trim();
    document.dispatchEvent(
      new CustomEvent(RENDER_EVENT, { detail: { query } }),
    );
  });

  document.addEventListener(RENDER_EVENT, function (event) {
    const incompleteBookshelfList = document.getElementById(
      "incompleteBookshelfList",
    );
    incompleteBookshelfList.innerHTML = "";

    const completeBookshelfList = document.getElementById(
      "completeBookshelfList",
    );
    completeBookshelfList.innerHTML = "";

    const query = event.detail ? event.detail.query || "" : "";
    const filteredBooks = books.filter((book) =>
      book.title.toLowerCase().includes(query),
    );

    for (const bookItem of filteredBooks) {
      const bookElement = makeBookElement(bookItem);
      if (!bookItem.isComplete) {
        incompleteBookshelfList.append(bookElement);
      } else {
        completeBookshelfList.append(bookElement);
      }
    }
  });

  document.addEventListener(SAVED_EVENT, function () {
    console.log(localStorage.getItem(STORAGE_KEY));
  });

  if (isStorageExist()) {
    loadDataFromStorage();
  }
});
