document.addEventListener("DOMContentLoaded", () => {

    const menus = document.querySelectorAll(".el-submenu");

    menus.forEach(menu => {

        const dropdown =
            menu.querySelector(".popper-cet-menu") ||
            menu.querySelector(".popper-lang-rate");

        if (!dropdown) return;

        menu.addEventListener("click", function(e) {

            if (window.innerWidth <= 992) {

                e.preventDefault();

                document.querySelectorAll(".popper-cet-menu,.popper-lang-rate").forEach(item => {

                    if (item !== dropdown)
                        item.style.display = "none";

                });

                dropdown.style.display =
                    dropdown.style.display === "block"
                        ? "none"
                        : "block";
            }

        });

    });

});