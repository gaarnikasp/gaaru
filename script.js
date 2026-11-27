
function showPage(pageId) {

    const pages = document.querySelectorAll(".page");

    pages.forEach(function(page) {
        page.classList.remove("active");
    });

    const selectedPage = document.getElementById(pageId);

    if (selectedPage) {
        selectedPage.classList.add("active");
    }

    window.scrollTo(0, 0);
}

function submitForm(event, message) {
    event.preventDefault();

    alert(message);

    event.target.reset();
}

function loginUser(event) {
    event.preventDefault();

    alert("Demo login only. Backend authentication is not connected.");

    event.target.reset();
}
