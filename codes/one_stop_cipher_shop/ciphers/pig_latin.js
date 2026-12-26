class PigLatin extends Cipher {

    /********* LOGIC *********/

    static logicallyEncrypt(plaintext) {
        let ciphertext = plaintext.replaceAll(
            /([a-z]+)/gi, 
            (match, p1, offset, string) => {
                let token = p1
                // Case 1: starts with vowel
                if (/[aeiou]/i.test(token[0])) {
                    return token + "way";
                }
                // Case 2: starts with consonants
                else {
                    console.log("Case 2: '" + token[0] + "'");
                    let splitAtVowels = token.split(/([aeiou]+)/);
                    let head = splitAtVowels.shift() + "ay";
                    let tail = splitAtVowels.join("");
                    return tail + head;
                }
            }
        )
        return ciphertext;
    }

    static logicallyDecrypt(ciphertext) {
        let plaintext = ciphertext.replaceAll(
            /([a-z]+)/gi, 
            (match, p1, offset, string) => {
                let token = p1;
                // Case 1: starts with vowel
                if (/w{1}ay$/i.test(token)) {
                    return token.slice(0, token.length - 3);
                }
                // Case 2: starts with consonants
                //         deal with "way" specifically
                else if (/^way$/i.test(token)) {
                    return "w";
                }
                //         deal with other consonants
                else {
                    return token[token.length - 3] + token.slice(0, token.length - 3);
                }
            }
        )
        return plaintext;
    }

    /********* DOM MANIPULATION *********/

    static setup() {
        // intentionally blank, no setup required
    }

    static encrypt() {
        // Get plaintext
        let plaintext = document.getElementById("plaintext")

        // Encrypt and display
        let ciphertext = document.getElementById("ciphertext")
        ciphertext.value = PigLatin.logicallyEncrypt(plaintext.value)
    }

    static decrypt() {
        // Get ciphertext
        let ciphertext = document.getElementById("ciphertext")

        // Decrypt and display
        let plaintext = document.getElementById("plaintext")
        plaintext.value = PigLatin.logicallyDecrypt(ciphertext.value)
    }

}