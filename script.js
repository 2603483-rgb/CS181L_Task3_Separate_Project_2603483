document.getElementById("addBook").addEventListener("click", function () {
  const input = document.getElementById("bookName");
  const title = input.value.trim();
  if (!title) {
    alert("Please enter a book title.");
    return;
  }
  const item = document.createElement("li");
  item.textContent = title;
  document.getElementById("bookList").appendChild(item);
  input.value = "";
});
