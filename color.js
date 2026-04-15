const colorPicker = document.getElementById("colorPicker")
const colorCode = document.getElementById("colorCode")

colorPicker.addEventListener("input",()=> {                         // It triggers the input event
    document.body.style.backgroundColor = colorPicker.value;        // When user set color ,then Body background will be change Automatically
    colorCode.textContent = colorPicker.value;                      // Text (Color Code) updated with selected color code
});

function copyColor(){                                              // This function used for button
    
    navigator.clipboard.writeText(colorPicker.value);              // It copies the selected color code in the clipboard
    alert("Color Code Copied:"+ colorPicker.value);                // It shows the alert msg with color code
}
