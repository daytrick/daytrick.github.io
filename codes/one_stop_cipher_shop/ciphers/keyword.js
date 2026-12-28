class Keyword extends Cipher {

    /********* LOGIC *********/

    static _workOutShifts(keyword) {
        let shifts = []
        for (const c of keyword.toLowerCase()) {
            let index = c.charCodeAt(0) - 'a'.charCodeAt(0)
            let shift = (index + 1) % 26        // want a to shift by 1
            shifts.push(shift)
        }
        return shifts
    }

    static _crypt(plaintext, shifts) {
        let ciphertext = ""
        let keywordIndex = 0
        for (const c of plaintext) {
            if (super.isAlpha(c)) {
                let baseA = (super.isUpperAlpha(c) ? 'A' : 'a')
                let index = c.charCodeAt(0) - baseA.charCodeAt(0)
                let newC = ((index + shifts[keywordIndex]) % 26) + baseA.charCodeAt(0)

                ciphertext += String.fromCharCode(newC)
                keywordIndex = (keywordIndex + 1) % shifts.length
            }
            else {
                ciphertext += c
            }
        }
        return ciphertext
    }

    static logicallyEncrypt(plaintext, keyword) {
        // Work out shifts for keyword
        let shifts = this._workOutShifts(keyword)

        // Encrypt
        return this._crypt(plaintext, shifts)
    }

    static logicallyDecrypt(ciphertext, keyword) {
        // Work out shifts for keyword
        let shifts = this._workOutShifts(keyword)
        shifts = shifts.map((shift) => (0 - shift + 26) % 26)

        // Encrypt
        return this._crypt(ciphertext, shifts)
    }

    /********* DOM MANIPULATION *********/

    static showConfig() {
        let cipherConfig = document.getElementById("cipherConfig")
    
        let span = document.createElement("span")
        let label = document.createElement("label")
        label.innerHTML = "Keyword: "
        let input = document.createElement("input")
        input.id = "keyword"
        input.type = "text"
        input.pattern = /^[A-Za-z]$/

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
        p1.innerHTML = "The keyword cipher reorders the alphabet so that the letters in the keyword are at the start of the alphabet (without repeats).";
        cipherInfo.appendChild(p1);
    }

    static setup() {
        Keyword.showConfig();
        Keyword.showInfo();
    }

    static encrypt() {
        // Get plaintext and keyword
        let plaintext = document.getElementById("plaintext")
        let keyword = document.getElementById("keyword")
        // Encrypt and display
        let ciphertext = document.getElementById("ciphertext")
        ciphertext.value = Keyword.logicallyEncrypt(plaintext.value, keyword.value.toLowerCase())
    }

    static decrypt() {
        // Get ciphertext and shift
        let ciphertext = document.getElementById("ciphertext")
        let keyword = document.getElementById("keyword")

        // Decrypt and display
        let plaintext = document.getElementById("plaintext")
        plaintext.value = Keyword.logicallyDecrypt(ciphertext.value, keyword.value.toLowerCase())
    }
}