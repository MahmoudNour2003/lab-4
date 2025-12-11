function applyStyle() {
    var paragraph = document.getElementById("targetParagraph");
    
    if (!paragraph) {
        console.error("Target paragraph not found!");
        return;
    }

    var styleProperties = [
        "fontFamily", 
        "textAlign", 
        "lineHeight", 
        "letterSpacing", 
        "textIndent", 
        "textTransform", 
        "textDecoration"
    ];

    styleProperties.forEach(function(property) {

        var checkedRadio = document.querySelector('input[name="' + property + '"]:checked');

        if (checkedRadio) {
            var styleValue = checkedRadio.value;

            paragraph.style[property] = styleValue;
        }
    });
}

window.onload = applyStyle;