class Atbash extends Cipher {

    /**
     * Atbash encryption. Mirrors the alphabet.
     * @param {string} plaintext 
     * @returns ciphertext
     */
    static encrypt(plaintext) {
        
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
    static decrypt(ciphertext) {
        // Symmetric cipher
        return this.encrypt(ciphertext)
    }

}