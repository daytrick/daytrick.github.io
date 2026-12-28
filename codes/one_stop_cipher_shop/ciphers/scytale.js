class Scytale extends Cipher {

    /********* LOGIC *********/

    static logicallyEncrypt(plaintext, circumference) {
        let ciphertext = ""

        // Strip line breaks out bc they don't make sense in scytale
        plaintext = plaintext.replace(/[\n\r]+/g, " ")

        // Scramble
        for (let offset = 0; offset < circumference; offset++) {
            for (let i = offset; i < plaintext.length; i += circumference) {
                ciphertext += plaintext[i]
            }
        }

        return ciphertext
    }

    static logicallyDecrypt(ciphertext, circumference) {
        let plaintext = ""

        // Strip line breaks out bc they don't make sense in scytale
        ciphertext = ciphertext.replace(/[\n\r]+/g, " ")

        // Work out pointers for each "column"
        let offsets = Array(circumference)
        let overflow = ciphertext.length % circumference
        let baseLen = Math.floor(ciphertext.length / circumference)
        for (let i = 0; i < circumference; i++) {
            if (i < overflow) {
                offsets[i] = i * (baseLen + 1)
            }
            else {
                offsets[i] = (i * baseLen) + overflow
            }
        }

        // Read along the pointers
        for (let i = 0; i < baseLen; i++) {
            for (const offset of offsets) {
                let index = offset + i
                plaintext += ciphertext[index]
            }
        }
        // Deal with overflow on the first few columns
        for (let o = 0; o < overflow; o++) {
            let offset = offsets[o]
            let index = offset + baseLen
            plaintext += ciphertext[index]
        }

        return plaintext
    }

    /********* DOM MANIPULATION *********/

    static showConfig() {
        let cipherConfig = document.getElementById("cipherConfig")

        let span = document.createElement("span")
        let label = document.createElement("label")
        label.innerHTML = "Circumference (in letters): "
        let input = document.createElement("input")
        input.id = "circumference"
        input.type = "number"
        input.min = 1

        label.appendChild(input)
        span.appendChild(label)
        cipherConfig.appendChild(span)
    }

    static showInfo() {
        let cipherInfo = document.getElementById("cipherInfo");

        // Clear
        cipherInfo.innerHTML = "";
        
        // Populate
        let desc = document.createElement("p");
        desc.innerHTML = "Scytale is a physical cipher where a long strip of material is wound around a stick, and the message is written down the strip so that it is scrambled when the strip is unwound. A stick of the same diameter is needed to read the message.";
        cipherInfo.appendChild(desc);
    }

    static setup() {
        Scytale.showConfig();
        Scytale.showInfo();
    }

    static encrypt() {
        // Get plaintext and shift
        let plaintext = document.getElementById("plaintext")
        let circumference = document.getElementById("circumference")
        // Encrypt and display
        let ciphertext = document.getElementById("ciphertext")
        ciphertext.value = Scytale.logicallyEncrypt(plaintext.value, Number(circumference.value))
    }

    static decrypt() {
        // Get ciphertext and shift
        let ciphertext = document.getElementById("ciphertext")
        let circumference = document.getElementById("circumference")

        // Decrypt and display
        let plaintext = document.getElementById("plaintext")
        plaintext.value = Scytale.logicallyDecrypt(ciphertext.value, Number(circumference.value))
    }

}