const themeToggle = document.getElementById("themeToggle");
const body = document.body;

themeToggle.addEventListener("click", () => {
    body.classList.toggle("pink");
    body.classList.toggle("light");
});

/* Default Welcome */
function loadDefault() {
    document.getElementById("headline").innerHTML =
    'Namaste...';

    document.getElementById("blogContent").innerHTML = `
    <p>Namaste. Welcome to my personal blog.</p>

    <p>Yes, I am an elephant.</p>

    <p>A large one. Emotionally stable. 
    Technically curious.</p>

    <p>I write minimal thoughts because I have 
    maximum memory.</p>

    <p>This place is simple. Quiet. Intentional.</p>

    <p>Sometimes I write about code like 
    <code>console.log("Ai will eat my job T_T")</code> 
    and pretend it is philosophy.</p>

    <p>Choose a blog from the left. 
    I promise not to stomp loudly.</p>

    <p style="margin-top:30px;">
        <a href="https://github.com/bangbangbo" target="_blank">
            <iconify-icon icon="mdi:github" width="24"></iconify-icon>
        </a>
    </p>
    `;
}

/* Load Blog */
async function loadBlog(name) {
    const response = await fetch(`data/${name}.json`);
    const data = await response.json();

    document.getElementById("headline").innerText = data.headline;

    let contentHTML = "";

    data.content.forEach(block => {
        if (block.type === "text") {
            contentHTML += `<p>${parseMarkdown(block.value)}</p>`;
        }

        if (block.type === "image") {
            contentHTML += `<img src="${block.value}" />`;
        }

        if (block.type === "inline-image") {
            contentHTML += `<img src="${block.value}" class="inline-img" />`;
        }
    });

    document.getElementById("blogContent").innerHTML = contentHTML;
}

/* Simple Markdown Parser (`code` only) */
function parseMarkdown(text) {
    return text.replace(/`(.*?)`/g, "<code>$1</code>");
}

/* Load default on page open */
loadDefault();