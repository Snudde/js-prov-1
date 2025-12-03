// 3. Hämta posts med fetch från denna url: https://jsonplaceholder.typicode.com/posts
// Visa title och body från varje post på sidan inuti: <div id="posts"></div>
// Visa endast posts från användaren med userId: 1

const postsEl = document.getElementById("posts");

async function getPosts() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts/");
    const data = await response.json();
    const limited = data.slice(0, 20);
    const content = limited.map((item) => {
      return `<div class="post-item"><h2>${item.title}</h2>
        <strong>${item.body}</strong></div>`;
    });

    const postItem = content.join("");
    postsEl.innerHTML = postItem;
    console.log(limited);
  } catch (error) {
    console.log("Något gick fel:", error);
  }
}

getPosts();
