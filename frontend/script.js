let form = document.getElementById("bookForm");
let button = document.getElementById("button");

let isEdit = false;
let currentBookId = "";

form.addEventListener("submit", function(event){

    event.preventDefault();

    let data = {

        book_id: Number(document.getElementById("book_id").value),
        title: document.getElementById("title").value,
        author: document.getElementById("author").value,
        category: document.getElementById("category").value,
        price: Number(document.getElementById("price").value),
        quantity: Number(document.getElementById("quantity").value),
        publisher: document.getElementById("publisher").value

    };

    if(!isEdit){

        fetch("http://127.0.0.1:8000/books/add/",{

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify(data)

        })

        .then(response=>response.json())

        .then(result=>{

            console.log(result);

            alert(result.message);

            form.reset();

            getBooks();

        });

    }

    else{

        fetch(`http://127.0.0.1:8000/books/update/${currentBookId}/`,{

            method:"PUT",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify(data)

        })

        .then(response=>response.json())

        .then(result=>{

            console.log(result);

            alert(result.message);

            form.reset();

            button.innerHTML="➕ Add Book";

            isEdit=false;

            currentBookId="";

            getBooks();

        });

    }

});

function getBooks(){

    fetch("http://127.0.0.1:8000/books/")

    .then(response=>response.json())

    .then(result=>{

        console.log(result);

        let output="";

        result.forEach(book=>{

            output+=`

            <tr>

            <td>${book.book_id}</td>

            <td>${book.title}</td>

            <td>${book.author}</td>

            <td>${book.category}</td>

            <td>₹${book.price}</td>

            <td>${book.quantity}</td>

            <td>${book.publisher}</td>

            <td>

            <button class="updateBtn"
            onclick="editBook(
            ${book.book_id},
            '${book.title}',
            '${book.author}',
            '${book.category}',
            ${book.price},
            ${book.quantity},
            '${book.publisher}'
            )">

            Update

            </button>

            <button class="deleteBtn"
            onclick="deleteBook(${book.book_id})">

            Delete

            </button>

            </td>

            </tr>

            `;

        });

        document.getElementById("bookList").innerHTML=output;

    });

}

function editBook(book_id,title,author,category,price,quantity,publisher){

    document.getElementById("book_id").value=book_id;

    document.getElementById("title").value=title;

    document.getElementById("author").value=author;

    document.getElementById("category").value=category;

    document.getElementById("price").value=price;

    document.getElementById("quantity").value=quantity;

    document.getElementById("publisher").value=publisher;

    button.innerHTML="✏️ Update Book";

    isEdit=true;

    currentBookId=book_id;

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

}

function deleteBook(book_id){

    if(confirm("Are you sure you want to delete this book?")){

        fetch(`http://127.0.0.1:8000/books/delete/${book_id}/`,{

            method:"DELETE"

        })

        .then(response=>response.json())

        .then(result=>{

            console.log(result);

            alert(result.message);

            getBooks();

        });

    }

}

document.getElementById("search").addEventListener("keyup",function(){

    let value=this.value.toLowerCase();

    let rows=document.querySelectorAll("#bookList tr");

    rows.forEach(row=>{

        let text=row.innerText.toLowerCase();

        if(text.includes(value))

            row.style.display="";

        else

            row.style.display="none";

    });

});

getBooks();