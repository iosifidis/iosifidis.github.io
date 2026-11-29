export function initCodeCopy() {
  document.querySelectorAll(".article-content pre").forEach((pre) => {
    if (pre.parentElement?.classList.contains("code-block-wrap")) return;
    const wrap = document.createElement("div");
    wrap.className = "code-block-wrap";
    pre.parentNode.insertBefore(wrap, pre);
    wrap.appendChild(pre);

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "code-copy-btn";
    btn.textContent = "Copy";
    btn.addEventListener("click", async () => {
      const codeText = pre.querySelector("code")?.innerText ?? pre.innerText;
      try {
        await navigator.clipboard.writeText(codeText);
        btn.textContent = "Αντιγράφηκε ✓";
        setTimeout(() => {
          btn.textContent = "Copy";
        }, 1800);
      } catch (_) {}
    });
    wrap.appendChild(btn);
  });
}
