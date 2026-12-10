class Cipher {
    
    /********* TO BE OVERRIDDEN *********/
    /**
     * Encrypt the plaintext.
     * @param {string} plaintext 
     * @return ciphertext
     */
    static encrypt(plaintext) {}

    /**
     * Decrypt the ciphertext.
     * @param {string} ciphertext 
     * @return plaintext
     */
    static decrypt(ciphertext) {}

    /********* HELPERS *********/
    
    /**
     * Check if the string is a single uppercase alphabetic character.
     * @param {string} ch 
     * @returns if is uppercase char
     */
    static isUpperAlpha(ch) {
        return /^[A-Z]$/.test(ch);
    }

    /**
     * Check if the string is a single lowercase alphabetic character.
     * @param {string} ch 
     * @returns if is lowercase char
     */
    static isLowerAlpha(ch) {
        return /^[a-z]$/.test(ch);
    }

}
