// Register User
async function registerUser() {

    const username =
        document.getElementById("username").value;

    const email =
        document.getElementById("email").value;

    const password =
        document.getElementById("password").value;

    const response = await fetch(
        "http://localhost:5000/api/auth/register",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username,
                email,
                password
            })
        }
    );

    const data = await response.json();

    alert(data.message);

    window.location.href = "login.html";
}

// Login User
async function loginUser() {

    const email =
        document.getElementById("email").value;

    const password =
        document.getElementById("password").value;

    const response = await fetch(
        "http://localhost:5000/api/auth/login",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email,
                password
            })
        }
    );

    const data = await response.json();

    alert(data.message);

    if (data.token) {

        localStorage.setItem(
            "token",
            data.token
        );

        window.location.href =
            "dashboard.html";
    }
}

// Create Post
async function createPost() {

    const title =
        document.getElementById("title").value;

    const content =
        document.getElementById("content").value;

    const response = await fetch(
        "http://localhost:5000/api/posts",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title,
                content,
                user_id: 1
            })
        }
    );

    const data = await response.json();

    alert(data.message);

    loadPosts();
}

// Load Posts
async function loadPosts() {

    const response =
        await fetch(
            "http://localhost:5000/api/posts"
        );

    const posts =
        await response.json();

    let output = "";

    posts.forEach(post => {

        output += `
            <div>

                <h3>${post.title}</h3>

                <p>${post.content}</p>

                <button onclick="deletePost(${post.id})">
                    Delete
                </button>

                <br><br>

                <input
                    type="text"
                    id="comment-${post.id}"
                    placeholder="Write a comment">

                <button
                    onclick="addComment(${post.id})">
                    Add Comment
                </button>

                <div id="comments-${post.id}"></div>

                <hr>

            </div>
        `;
    });

    const postsDiv =
        document.getElementById("posts");

    if (postsDiv) {
        postsDiv.innerHTML = output;
    }

    posts.forEach(post => {
        loadComments(post.id);
    });
}

// Delete Post
async function deletePost(id) {

    await fetch(
        `http://localhost:5000/api/posts/${id}`,
        {
            method: "DELETE"
        }
    );

    alert("Post Deleted Successfully");

    loadPosts();
}

// Add Comment
async function addComment(postId) {

    const comment =
        document.getElementById(
            `comment-${postId}`
        ).value;

    const response = await fetch(
        "http://localhost:5000/api/comments",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                comment,
                user_id: 1,
                post_id: postId
            })
        }
    );

    const data = await response.json();

    alert(data.message);

    loadComments(postId);
}

// Load Comments
async function loadComments(postId) {

    const response = await fetch(
        `http://localhost:5000/api/comments/${postId}`
    );

    const comments =
        await response.json();

    let output = "<h4>Comments</h4>";

    comments.forEach(comment => {

        output += `
            <p>${comment.comment}</p>
        `;
    });

    document.getElementById(
        `comments-${postId}`
    ).innerHTML = output;
}

// Auto Load Posts On Dashboard
if (document.getElementById("posts")) {
    loadPosts();
}