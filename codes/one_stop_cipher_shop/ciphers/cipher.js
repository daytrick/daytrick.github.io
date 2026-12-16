class Cipher {
    
    /********* TO BE OVERRIDDEN *********/

    /**
     * Set up DOM elements required for cipher configuration.
     */
    static setup() {}

    /**
     * Encrypt the plaintext.
     */
    static encrypt() {}

    /**
     * Decrypt the ciphertext.
     */
    static decrypt() {}

    /********* HELPERS *********/

    static isAlpha(ch) {
        return /^[A-Za-z]$/.test(ch)
    }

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

    /**
     * Check if the string is a single whitespace character.
     * @param {string} ch 
     * @returns if is whitespace char
     */
    static isWhitespsace(ch) {
        return /^[\s]$/.test(ch)
    }

}
