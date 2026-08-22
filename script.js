function updateDateTime() {

    const now = new Date();

    const dateElement =
        document.getElementById("current-date");

    const timeElement =
        document.getElementById("current-time");


    if (dateElement) {

        dateElement.textContent =
            now.toLocaleDateString(
                "en-US",
                {
                    weekday: "short",
                    month: "long",
                    day: "numeric",
                    year: "numeric"
                }
            );

    }


    if (timeElement) {

        timeElement.textContent =
            now.toLocaleTimeString(
                "en-US",
                {
                    hour: "2-digit",
                    minute: "2-digit",
                    second: "2-digit"
                }
            );

    }

}



/* GREETING */

function updateGreeting() {

    const hour =
        new Date().getHours();


    const greetingElement =
        document.getElementById("greeting");


    if (!greetingElement) return;


    let greeting;


    if (hour >= 5 && hour < 12) {

        greeting = "Good Morning";

    }

    else if (hour >= 12 && hour < 17) {

        greeting = "Good Afternoon";

    }

    else if (hour >= 17 && hour < 21) {

        greeting = "Good Evening";

    }

    else {

        greeting = "Good Night";

    }


    greetingElement.textContent =
        greeting;

}



/* THEME */

const themeToggle =
    document.getElementById("theme-toggle");


const savedTheme =
    localStorage.getItem("theme");


if (savedTheme === "light") {

    document.documentElement
        .setAttribute(
            "data-bs-theme",
            "light"
        );


    if (themeToggle) {

        themeToggle.textContent =
            "☀️";

    }

}

else {

    document.documentElement
        .setAttribute(
            "data-bs-theme",
            "dark"
        );


    if (themeToggle) {

        themeToggle.textContent =
            "🌙";

    }

}



/* THEME BUTTON CLICK */

if (themeToggle) {

    themeToggle.addEventListener(
        "click",
        function () {

            const currentTheme =
                document.documentElement
                    .getAttribute(
                        "data-bs-theme"
                    );


            if (currentTheme === "dark") {

                document.documentElement
                    .setAttribute(
                        "data-bs-theme",
                        "light"
                    );


                themeToggle.textContent =
                    "☀️";


                localStorage.setItem(
                    "theme",
                    "light"
                );

            }

            else {

                document.documentElement
                    .setAttribute(
                        "data-bs-theme",
                        "dark"
                    );


                themeToggle.textContent =
                    "🌙";


                localStorage.setItem(
                    "theme",
                    "dark"
                );

            }

        }
    );

}



/* FOOTER YEAR */

const yearElement =
    document.getElementById("current-year");


if (yearElement) {

    yearElement.textContent =
        new Date().getFullYear();

}



/* RUN FUNCTIONS */

updateDateTime();

updateGreeting();


setInterval(
    updateDateTime,
    1000
);
