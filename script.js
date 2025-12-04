// Dummy Data (Replace with Amplify API call later)
const blogs = [
  {
    id: 1,
    title: "Deploying Your First App on AWS Amplify",
    date: "2025-01-01",
    content: "AWS Amplify lets you deploy full-stack apps easily. This guide walks through deployment..."
  },
  {
    id: 2,
    title: "Understanding GraphQL with AWS AppSync",
    date: "2025-01-02",
    content: "AWS AppSync provides a managed GraphQL API service that simplifies backend communication..."
  },
  {
    id: 3,
    title: "Building Serverless Applications",
    date: "2025-01-03",
    content: "With AWS Lambda, DynamoDB, and Amplify, building serverless applications becomes easy..."
  }
];

/****************************
 * BLOG LIST PAGE
 ****************************/
if (window.location.pathname.includes("index.html")) {
  const listContainer = document.getElementById("blog-list");

  blogs.forEach(post => {
    const card = document.createElement("div");
    card.className = "blog-card";

    card.innerHTML = `
      <div class="blog-title"><a href="post.html?id=${post.id}">${post.title}</a></div>
      <div class="blog-date">Posted on ${post.date}</div>
      <div class="blog-content">
        ${post.content.substring(0, 120)}... 
        <a href="post.html?id=${post.id}">Read more</a>
      </div>
    `;

    listContainer.appendChild(card);
  });
}

/****************************
 * SINGLE BLOG PAGE
 ****************************/
if (window.location.pathname.includes("post.html")) {
  const urlParams = new URLSearchParams(window.location.search);
  const id = parseInt(urlParams.get("id"));

  const post = blogs.find(b => b.id === id);

  if (post) {
    document.getElementById("post-title").innerText = post.title;
    document.getElementById("post-date").innerText = `Posted on ${post.date}`;
    document.getElementById("post-content").innerText = post.content;
  }
}
