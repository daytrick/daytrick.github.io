class Caesar extends Cipher {

    /********* LOGIC *********/

    static logicallyEncrypt(plaintext, shift) {
        let ciphertext = ""

        for (const c of plaintext) {
            if (super.isAlpha(c)) {
                let baseA = (super.isUpperAlpha(c) ? 'A' : 'a')
                let index = c.charCodeAt(0) - baseA.charCodeAt(0)
                let newC = ((index + shift) % 26) + baseA.charCodeAt(0)
                ciphertext += String.fromCharCode(newC)
            }
            else {
                ciphertext += c
            }
        }

        return ciphertext
    }

    static logicallyDecrypt(ciphertext, shift) {
        return Caesar.logicallyEncrypt(ciphertext, (52 - shift) % 26)
    }

    /********* DOM MANIPULATION *********/

    static showConfig() {
        let cipherConfig = document.getElementById("cipherConfig")

        let span = document.createElement("span")
        let label = document.createElement("label")
        label.innerHTML = "Shift: "
        let input = document.createElement("input")
        input.id = "caesarShift"
        input.type = "number"
        input.min = 1
        input.max = 25

        label.appendChild(input)
        span.appendChild(label)
        cipherConfig.appendChild(span)
    }

    static showInfo() {
        let cipherInfo = document.getElementById("cipherInfo");

        // Clear
        cipherInfo.innerHTML = "";
        
        // Populate
        let p1 = document.createElement("p");
        p1.innerHTML = "The Caesar cipher shifts the alphabet by a specified value. For example, a shift of two would mean A is written as C.";
        cipherInfo.appendChild(p1);
        let p2 = document.createElement("p");
        p2.innerHTML = "It is also called a rotational cipher and can be denoted by ROT<number>, for example ROT13 for a shift of 13.";
        cipherInfo.appendChild(p2);
    }

    static setup() {
        Caesar.showConfig();
        Caesar.showInfo();
    }

    static encrypt() {
        // Get plaintext and shift
        let plaintext = document.getElementById("plaintext")
        let shift = document.getElementById("caesarShift")
        // Encrypt and display
        let ciphertext = document.getElementById("ciphertext")
        ciphertext.value = Caesar.logicallyEncrypt(plaintext.value, Number(shift.value))
    }

    static decrypt() {
        // Get ciphertext and shift
        let ciphertext = document.getElementById("ciphertext")
        let shift = document.getElementById("caesarShift")

        // Decrypt and display
        let plaintext = document.getElementById("plaintext")
        plaintext.value = Caesar.logicallyDecrypt(ciphertext.value, Number(shift.value))
    }

}