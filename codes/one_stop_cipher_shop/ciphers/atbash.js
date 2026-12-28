class Atbash extends Cipher {

    /********* LOGIC *********/

    /**
     * Atbash encryption. Mirrors the alphabet.
     * @param {string} plaintext 
     * @returns ciphertext
     */
    static logicallyEncrypt(plaintext) {
        
        let ciphertext = ""
        
        // Encrypt letter by letter
        for (const c of plaintext) {
            // Handle case
            if (super.isUpperAlpha(c) || super.isLowerAlpha(c)) {
                let baseA = (super.isUpperAlpha(c) ? 'A' : 'a')
                let baseZ = (super.isUpperAlpha(c) ? 'Z' : 'z')

                let shift = c.charCodeAt(0) - baseA.charCodeAt(0)
                let flipped = baseZ.charCodeAt(0) - shift

                ciphertext += String.fromCharCode(flipped)
            }
            // Otherwise, leave it alone
            else {
                ciphertext += c
            }
        }

        return ciphertext
    }

    /**
     * Atbash decryption. Same as encryption.
     * @param {string} ciphertext 
     * @returns plaintext
     */
    static logicallyDecrypt(ciphertext) {
        // Symmetric cipher
        return Atbash.logicallyEncrypt(ciphertext)
    }

    /********* DOM MANIPULATION *********/

    static showInfo() {
        let cipherInfo = document.getElementById("cipherInfo");

        // Clear
        cipherInfo.innerHTML = "";
        
        // Populate
        let desc = document.createElement("p");
        desc.innerHTML = "Atbash mirrors the alphabet so that A becomes Z, Z becomes A, B becomes Y, and so on.";
        cipherInfo.appendChild(desc);
    }

    static setup() {
        Atbash.showInfo();
    }

    static encrypt() {
        // Get plaintext
        let plaintext = document.getElementById("plaintext")

        // Encrypt and display
        let ciphertext = document.getElementById("ciphertext")
        ciphertext.value = Atbash.logicallyEncrypt(plaintext.value)
    }

    static decrypt() {
        // Get ciphertext
        let ciphertext = document.getElementById("ciphertext")

        // Decrypt and display
        let plaintext = document.getElementById("plaintext")
        plaintext.value = Atbash.logicallyDecrypt(ciphertext.value)
    }

}