(() => {

    const items = [
        ...document.querySelectorAll(".lab-open")
    ];

    const viewer = document.getElementById("lab-viewer");

    if (!viewer || !items.length) return;

    const image = document.getElementById("lab-fullscreen");
    const caption = document.getElementById("lab-caption");

    let current = 0;

    function show(index) {

        current = (index + items.length) % items.length;

        image.src = items[current].dataset.src;
        caption.textContent = items[current].dataset.title;
        image.alt = caption.textContent;

        if (!viewer.open) viewer.showModal();
    }

    items.forEach((item, index) => {
        item.addEventListener("click", () => show(index));
    });

    document.getElementById("lab-close")
        .addEventListener("click", () => viewer.close());

    document.getElementById("lab-prev")
        .addEventListener("click", () => show(current - 1));

    document.getElementById("lab-next")
        .addEventListener("click", () => show(current + 1));

    document.addEventListener("keydown", event => {
        if (!viewer.open) return;

        if (event.key === "ArrowRight") show(current + 1);
        if (event.key === "ArrowLeft") show(current - 1);
    });

})();
