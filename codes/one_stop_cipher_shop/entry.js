/********* ENTRY POINTS *********/

/**
 * Mapping for cipher names to their implementation.
 */
const registry = {
    "atbash": Atbash,
    "caesar": Caesar,
    "keyword": Keyword,
    "pig latin": PigLatin,
    "playfair": Playfair,
    "polybius": Polybius,
    "scytale": Scytale,
}

/********* CIPHER SELECTION *********/

/**
 * Update the current cipher based on the dropdown selection.
 */
function onCipherChange() {
    // Detect cipher
    let cipherName = document.getElementById("cipherSelection").value
    console.log("Cipher: " + cipherName)

    // Update DOM
    let cipherConfig = document.getElementById("cipherConfig")
    cipherConfig.innerHTML = ""
    registry[cipherName].setup()
    console.log("Updated DOM")
    
    // Update encrypt method
    let encryptButton = document.getElementById("encrypt")
    encryptButton.onclick = registry[cipherName].encrypt

    // Update decrypt method
    let decryptButton = document.getElementById("decrypt")
    decryptButton.onclick = registry[cipherName].decrypt
}

function onload() {
    onCipherChange()
}
