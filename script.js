const copyIcon = `
    <svg width="16" height="16" viewBox="0 0 16 16"
        fill="none" stroke="currentColor" stroke-width="1.3">
        <rect x="5" y="5" width="9" height="9" rx="2"/>
        <path d="M11 5V3a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v7a1 1 0 0 0 1 1h2"/>
    </svg>
`;

const checkIcon = `
    <svg width="16" height="16" viewBox="0 0 16 16"
        fill="none" stroke="#1a7f37" stroke-width="1.8"
        stroke-linecap="round" stroke-linejoin="round">
        <path d="M3 8l3 3 7-7"/>
    </svg>
`;

document.addEventListener("zero-md-rendered", event => {
    const root = event.target.shadowRoot;
    if (!root) return;

    root.querySelectorAll("pre").forEach(pre => {
        const code = pre.querySelector("code");
        if (!code || pre.querySelector(".copy-code")) return;

        const button = document.createElement("button");

        button.className = "copy-code";
        button.type = "button";
        button.title = "코드 복사";
        button.setAttribute("aria-label", "코드 복사");
        button.innerHTML = copyIcon;

        button.onclick = async () => {
            try {
                await navigator.clipboard.writeText(code.textContent);
                button.innerHTML = checkIcon;
            } catch {
                button.textContent = "!";
            }

            setTimeout(() => {
                button.innerHTML = copyIcon;
            }, 1500);
        };

        pre.appendChild(button);
    });
});