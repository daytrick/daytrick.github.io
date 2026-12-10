/********* ENTRY POINTS *********/

/**
 * Mapping for cipher names to their implementation.
 */
const registry = {
    "atbash": Atbash
    // "caesar": null,
    // "polybius": null
}

/********* CIPHER SELECTION *********/

/**
 * Update the current cipher based on the dropdown selection.
 */
function onCipherChange() {
    // Detect cipher
    let cipherName = document.getElementById("cipherSelection").value
    console.log("Cipher: " + cipherName)

    // Get relevant fields
    let plaintext = document.getElementById("plaintext")
    let ciphertext = document.getElementById("ciphertext")
    
    // Update encrypt method
    let encryptButton = document.getElementById("encrypt")
    encryptButton.onclick = () => {
        let ciphered = registry[cipherName].encrypt(plaintext.value)
        ciphertext.value = ciphered
    }

    // Update decrypt method
    let decryptButton = document.getElementById("decrypt")
    decryptButton.onclick = () => {
        plaintext.value = registry[cipherName].decrypt(ciphertext.value)
    }
}

function onload() {
    onCipherChange()
}
