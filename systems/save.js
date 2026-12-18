// define save slots
const SAVE_KEY = "fantasy_rpg_save";
const MAX_SAVE_SLOTS = 6;

function getSaveKey(slot) {

    if (slot === 1) {
        return SAVE_KEY;
    }

    return SAVE_KEY + "_" + slot;

}


// function for saving a game
function saveGame(slot) {

    try {

        const key = getSaveKey(slot);

        const existingSave = localStorage.getItem(key);

        if (existingSave !== null) {

            const confirmed = confirm(
                "Overwrite Save Slot " + slot + "?"
            );

            if (!confirmed) {
                return;
            }

        }

        const saveData = {
            version: 1,
            savedAt: new Date().toISOString(),
            currentScene: currentScene,
            player: player
        };

        localStorage.setItem(
            key,
            JSON.stringify(saveData)
        );

        renderSaveSlots();

        setText(
            "saveStatus",
            "Game saved to Slot " + slot
        );

    } catch (error) {
        setText(
            "saveStatus",
            "Unable to save game: " + error.message
        );

        console.error(error);

    }

}


// Loading a game

function loadGame(slot) {

    try {

        const savedData = localStorage.getItem(
            getSaveKey(slot)
        );

        if (savedData === null) {

            setText("saveStatus", "This slot is empty.");
            return;

        }

        const saveData = JSON.parse(savedData);

        if (
            saveData.version !== 1 ||
            !saveData.player ||
            saveData.currentScene !== "sex_choice" ||
            ![null, "female", "male"].includes(
                saveData.player.sex
            )
        ) {
            throw new Error("Invalid save data.");
        }

        player = saveData.player;

        currentScene = saveData.currentScene;

        renderSexChoice();

        setText(
            "saveStatus",
            "Game loaded from Slot " + slot
        );

    } catch (error) {

        setText("saveStatus", "Unable to load game.");
        console.error(error);

    }

}

// Generate all 6 slots automatically.

function renderSaveSlots() {

    const container = document.getElementById("saveSlots");

    container.replaceChildren();

    for (let slot = 1; slot <= MAX_SAVE_SLOTS; slot++) {

        const savedData = localStorage.getItem(
            getSaveKey(slot)
        );

        let save = null;

        try {
            save = JSON.parse(savedData);
        } catch (error) {
            console.error(error);
        }

        const row = document.createElement("div");
        row.className = "save-slot";

        const info = document.createElement("div");
        info.className = "save-info";

        const title = document.createElement("h3");
        title.textContent = "Save Slot " + slot;

        const description = document.createElement("p");

        if (save && save.player) {

            const sex = save.player.sex;

            description.textContent =
                (sex || "Unselected") +
                " | " +
                new Date(save.savedAt).toLocaleString();

        } else {

            description.textContent = "Empty slot";

        }

        info.append(title, description);

        const saveButton = document.createElement("button");

        saveButton.textContent = "Save";

        saveButton.addEventListener("click", () => {
            saveGame(slot);
        });

        const loadButton = document.createElement("button");

        loadButton.textContent = "Load";

        loadButton.disabled = !(save && save.player);

        loadButton.addEventListener("click", () => {
            loadGame(slot);
        });

        row.append(info, saveButton, loadButton);

        container.appendChild(row);

    }

}
