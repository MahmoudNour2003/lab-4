document.addEventListener("keydown", (event) => {
        alert("ASCII code: " + event.keyCode);

        let modifiers = [];
        if (event.altKey) modifiers.push("Alt");
        if (event.ctrlKey) modifiers.push("Ctrl");
        if (event.shiftKey) modifiers.push("Shift");

        if (modifiers.length > 0) {
            alert("Modifier keys pressed: " + modifiers.join(", "));
        }
    });


    document.addEventListener("contextmenu", (event) => {
        event.preventDefault();
        alert("Right-click is disabled!");
    });