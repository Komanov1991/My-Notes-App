// let inputnote = document.querySelector("#noteinput");
// let ttrnote = document.querySelector("#notetext");
// let btnadd = document.querySelector("#btnnote");
// let list = document.querySelector(".list_produce");
// // Đưa mảng notes ra ngoài để không bị reset mỗi lần bấm
// let notes = [];

// btnadd.addEventListener("click", function (e) {
//   if (inputnote.value === "") {
//     alert("Please enter a note title.");
//     return;
//   }
//   if (ttrnote.value === "") {
//     alert("Please enter a note content.");
//     return;
//   }

//   // Tạo note mới với số thứ tự tự tăng
//   const newNoteObj = {
//     id: notes.length + 1, // 👈 Tự động tăng Note 1, 2, 3...
//     title: inputnote.value,
//     content: ttrnote.value,
//   };

//   // Lưu vào mảng
//   notes.push(newNoteObj);

//   let newNote = document.createElement("li");
//   newNote.innerHTML = `
//     <div class = "note_item">
//       <p><strong>Note ${newNoteObj.id}</strong></p>
//       <h1>${newNoteObj.title}</h1>
//       <p>${newNoteObj.content}</p>
//       <div class="btn_group">
//       <button id="delete">Delete Note</button>
//       <button id="edit">Edit Note</button>
//       </div>
//     </div>
//   `;

//   list.appendChild(newNote);
//   inputnote.value = "";
//   ttrnote.value = "";
//   e.preventDefault();
// });

let inputnote = document.querySelector("#noteinput");
let ttrnote = document.querySelector("#notetext");
let btnadd = document.querySelector("#btnnote");
let list = document.querySelector(".list_produce");

// --------------------
// LOAD LOCAL STORAGE
// --------------------
let notes = JSON.parse(localStorage.getItem("notes")) || [];
renderNotes();

// --------------------
// ADD NOTE
// --------------------
btnadd.addEventListener("click", function (e) {
  e.preventDefault();

  if (inputnote.value === "" || ttrnote.value === "") {
    alert("Please enter full note info.");
    return;
  }

  const newNoteObj = {
    id: Date.now(), // ID duy nhất
    title: inputnote.value,
    content: ttrnote.value,
  };

  notes.push(newNoteObj);
  saveNotes();
  renderNotes();

  inputnote.value = "";
  ttrnote.value = "";
});

// --------------------
// RENDER NOTES
// --------------------
function renderNotes() {
  list.innerHTML = "";

  notes.forEach((note, index) => {
    let newNote = document.createElement("li");

    newNote.innerHTML = `
      <div class="note_item">
        <p><strong>Note ${index + 1}</strong></p>
        <h1>${note.title}</h1>
        <p>${note.content}</p>

        <div class="btn_group">
          <button class="btn_delete" data-id="${note.id}">Delete</button>
          <button class="btn_edit" data-id="${note.id}">Edit</button>
        </div>
      </div>
    `;

    list.appendChild(newNote);
  });

  attachDeleteEvents();
  attachEditEvents();
}

// --------------------
// DELETE ONE NOTE
// --------------------
function attachDeleteEvents() {
  document.querySelectorAll(".btn_delete").forEach((btn) => {
    btn.addEventListener("click", function () {
      let id = this.getAttribute("data-id");
      notes = notes.filter((note) => note.id != id);

      saveNotes();
      renderNotes();
    });
  });
}

// --------------------
// EDIT NOTE USING PROMPT
// --------------------
function attachEditEvents() {
  document.querySelectorAll(".btn_edit").forEach((btn) => {
    btn.addEventListener("click", function () {
      let id = this.getAttribute("data-id");
      let note = notes.find((n) => n.id == id);

      let newTitle = prompt("Enter new note title:", note.title);
      if (newTitle === null) return; // Cancel

      let newContent = prompt("Enter new note content:", note.content);
      if (newContent === null) return; // Cancel

      note.title = newTitle.trim();
      note.content = newContent.trim();

      saveNotes();
      renderNotes();
    });
  });
}

// --------------------
// SAVE LOCAL
// --------------------
function saveNotes() {
  localStorage.setItem("notes", JSON.stringify(notes));
}
