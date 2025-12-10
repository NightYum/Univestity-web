  function addComment() {
    const now = new Date();
    const dateTime = now.toLocaleString();
    const name = document.getElementById("nameInput").value.trim();
    const text = document.getElementById("textInput").value.trim();

    if (!name || !text) return;

    const comment = document.createElement("div");
    comment.className = "comment";

    comment.innerHTML = `
      <strong>${dateTime}</strong>
      <strong>${name}</strong>
      <span>${text}</span>
    `;

    document.getElementById("container-all-comment").appendChild(comment);

    document.getElementById("nameInput").value = "";
    document.getElementById("textInput").value = "";
  }