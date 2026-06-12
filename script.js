document.addEventListener("DOMContentLoaded", () => {
	const currentPath = window.location.pathname.split("/").pop() || "index.html";

	document.querySelectorAll(".sidebar-nav a").forEach((link) => {
		const linkPath = link.getAttribute("href");

		if (linkPath === currentPath) {
			link.classList.add("active");
			link.setAttribute("aria-current", "page");
		}
	});
});