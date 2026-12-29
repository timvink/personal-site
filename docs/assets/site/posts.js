// Fill <ol class="posts" data-count="N"> with the latest posts from the JSON feed the build writes.
const list = document.querySelector("ol.posts[data-count]");
const feed = await fetch("/feed_json_created.json").then((r) => r.json());
const date = new Intl.DateTimeFormat("en", { year: "numeric", month: "short", day: "numeric" });

function summary(html) {
  const p = new DOMParser().parseFromString(html, "text/html").querySelector("p");
  const text = p ? p.textContent.trim() : "";
  return text.length > 200 ? text.slice(0, 200).replace(/\s+\S*$/, "") + "…" : text;
}

list.replaceChildren(
  ...feed.items.slice(0, Number(list.dataset.count)).map((post) => {
    const li = document.createElement("li");
    li.innerHTML = `<time></time><h3><a></a></h3><p></p>`;
    li.querySelector("time").dateTime = post.date_published;
    li.querySelector("time").textContent = date.format(new Date(post.date_published));
    li.querySelector("a").href = new URL(post.url).pathname;
    li.querySelector("a").textContent = post.title;
    li.querySelector("p").textContent = summary(post.content_html);
    return li;
  }),
);
