// Project filtering

const filterButtons = document.querySelectorAll(".filter-btn");

const projectItems = document.querySelectorAll(".project-item");


filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        const selectedCategory = button.dataset.filter;


        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");


        projectItems.forEach(project => {

            const projectCategory = project.dataset.category;

            if (
                selectedCategory === "all" ||
                selectedCategory === projectCategory
            ) {

                project.classList.remove("hidden");

            } else {

                project.classList.add("hidden");

            }

        });

    });

});


// skill filtering

const skillButtons = document.querySelectorAll(".skill-filter");

const skillGroups = document.querySelectorAll(".skill-group");


skillButtons.forEach(button => {

    button.addEventListener("click", () => {

        const selectedSkill = button.dataset.skillFilter;

        skillButtons.forEach(btn => {
            btn.classList.remove("active");
            btn.setAttribute("aria-pressed", "false");
        });

        button.classList.add("active");
        button.setAttribute("aria-pressed", "true");

        skillGroups.forEach(group => {

            const category = group.dataset.skillCategory;

            if (
                selectedSkill === "all" ||
                selectedSkill === category
            ) {

                group.classList.remove("hidden");

            } else {

                group.classList.add("hidden");

            }

        });

    });

});
