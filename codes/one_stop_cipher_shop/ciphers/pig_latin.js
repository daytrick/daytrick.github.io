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

    static showInfo() {
        let cipherInfo = document.getElementById("cipherInfo");

        // Clear
        cipherInfo.innerHTML = "";
        
        // Populate
        let desc = document.createElement("p");
        desc.innerHTML = "Pig Latin adds a suffix to the end of every word, depending on whether the word starts with a vowel or a consonant.";
        cipherInfo.appendChild(desc);

        let ol = document.createElement("ol");
        let li1 = document.createElement("li");
        li1.innerHTML = "If begins with a vowel: add -way to the end of the word.";
        ol.appendChild(li1);
        let li2 = document.createElement("li");
        li2.innerHTML = "If begins with a consonant: take the first group of consonants, append it to the rest of the word, and suffix with -ay.";
        ol.appendChild(li2);
        cipherInfo.appendChild(ol);
    }

    static setup() {
        PigLatin.showInfo();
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