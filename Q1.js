const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT.firebaseapp.com",
    projectId: "YOUR_PROJECT",
    storageBucket: "YOUR_PROJECT.appspot.com",
    messagingSenderId: "YOUR_ID",
    appId: "YOUR_APP_ID"
};

const app = firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();


const bookList = document.getElementById("bookList");
const addBookBtn = document.getElementById("addBookBtn");


addBookBtn.addEventListener("click", async () => {
    let book = {
        title: document.getElementById("title").value,
        author: document.getElementById("author").value,
        price: document.getElementById("price").value,
        coverImageURL: document.getElementById("image").value
    };

    await db.collection("books").add(book);
    alert("Book Added!");
});

function renderBooks(books) {
    bookList.innerHTML = "";

    books.forEach(doc => {
        const data = doc.data();
        const id = doc.id;

        let card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <img src="${data.coverImageURL}" alt="book">
            <h3>${data.title}</h3>
            <p><b>Author:</b> ${data.author}</p>
            <p><b>Price:</b> ₹${data.price}</p>

            <button onclick="updateAuthor('${id}', '${data.author}')">Update Author</button>
            <button onclick="deleteBook('${id}')">Delete</button>
            <button onclick="alert('Title: ${data.title}\nAuthor: ${data.author}\nPrice: ₹${data.price}')">View Details</button>
        `;

        bookList.appendChild(card);
    });
}


async function updateAuthor(id, currentAuthor) {
    let newAuthor = prompt("Enter new author name:", currentAuthor);

    if (newAuthor) {
        await db.collection("books").doc(id).update({ author: newAuthor });
        alert("Author Updated!");
    }
}


async function deleteBook(id) {
    await db.collection("books").doc(id).delete();
    alert("Book Deleted!");
}


db.collection("books").onSnapshot(snapshot => {
    renderBooks(snapshot.docs);
});
