class Caesar extends Cipher {

    /********* LOGIC *********/

    static logicallyEncrypt(plaintext, shift) {
        let ciphertext = ""

        for (const c of plaintext) {
            if (super.isUpperAlpha(c) || super.isLowerAlpha(c)) {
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

    static setup() {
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