
let player = {
    sex: null
};

let localization = {};

let currentScene = "sex_choice";


// reusable json caller 
async function loadLocalization(filename) {

    const response = await fetch(
        "localization/en/" + filename + ".json"
    );

    if (!response.ok) {
        throw new Error("Cannot load " + filename);
    }

    localization = await response.json();
}


// reusable text rendering function 
function setText(elementId, content) {

    document.getElementById(elementId).textContent =
        content;

}



// reusable button generator
function createButton(label, action) {

    const button = document.createElement("button");

    button.textContent = label;

    button.addEventListener("click", action);

    document.getElementById("choices")
        .appendChild(button);

}


// initial choic for sex
function renderSexChoice() {

    const scene = localization.sex_choice;

    setText("pageTitle", localization.title);

    setText("sectionTitle", scene.title);

    setText("storyText", scene.description);

    setText("selection", scene.no_selection);

    document.getElementById("choices").replaceChildren();

    createButton(scene.female, () => {
        chooseSex("female");
    });

    createButton(scene.male, () => {
        chooseSex("male");
    });

}



//records player selection
function chooseSex(sex) {

    player.sex = sex;

    const scene = localization.sex_choice;

    setText(
        "selection",
        scene.selected.replace("{sex}", scene[sex])
    );

    console.log(player);

}


// game starting function

async function startGame() {

    try {

        await loadLocalization("character-creation");

        renderSexChoice();

        renderSaveSlots();

    } catch (error) {

        setText(
            "storyText",
            "Failed to initialize game."
        );

        console.error(error);

    }

}

startGame();

