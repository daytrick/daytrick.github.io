class Polybius extends Cipher {

    /********* LOGIC *********/

    static logicallyEncrypt(plaintext) {
        plaintext = plaintext.toLowerCase()

        let ciphertext = ""
        for (const c of plaintext) {
            if (super.isLowerAlpha(c)) {
                let afterIShift = c <= 'i' ? 0 : -1
                let index = (c.charCodeAt(0) - 'a'.charCodeAt(0)) + afterIShift
                let row = Math.floor(index / 5) + 1
                let col = (index % 5) + 1
                ciphertext += String(row) + String(col)
            }
            else if (super.isWhitespsace(c)) {
                ciphertext += c
            }
            // ignore it otherwise
        }

        return ciphertext
    }

    static logicallyDecrypt(ciphertext) {
        ciphertext = String(ciphertext).trim()

        let plaintext = ""

        let words = ciphertext.split(/\s+/)
        let whitespace = ciphertext.matchAll(/\s+?/g)
        for (let i = 0; i < words.length; i++) {
            const word = String(words[i])

            for (let j = 0; j < word.length; j += 2) {
                let row = Number(word[j])
                let col = Number(word[j + 1])
                let afterIShift = ((row > 2) || ((row == 2) && (col > 4))) ? 1 : 0
                // col > 4 bc assume i and not j based on letter frequency
                let index = ((row - 1) * 5) + (col - 1) + afterIShift
                plaintext += String.fromCharCode('a'.charCodeAt(0) + index)
            }
            
            if (i < (words.length - 1)) {
                let w = whitespace.next().value[0]
                plaintext += w[0]
            }
        }
        
        return plaintext

    }

    /********* DOM MANIPULATION *********/

    static showInfo() {
        let cipherInfo = document.getElementById("cipherInfo");

        // Clear
        cipherInfo.innerHTML = "";
        
        // Populate
        let desc = document.createElement("p");
        desc.innerHTML = "Polybius represents the alphabet using coordinates on a 5x5 grid. To get the alphabet to fit, I and J are usually combined. Alternatively, Q is straight up omitted, but that is objectively worse.";
        cipherInfo.appendChild(desc);
        let table = document.createElement("table");
        table.style.textAlign = "center";
        table.innerHTML = `
        <tr>
            <th></th>
            <th>1</th>
            <th>2</th>
            <th>3</th>
            <th>4</th>
            <th>5</th>
        </tr>
        <tr>
            <th>1</th>
            <td>A</td>
            <td>B</td>
            <td>C</td>
            <td>D</td>
            <td>E</td>
        </tr>
        <tr>
            <th>2</th>
            <td>F</td>
            <td>G</td>
            <td>H</td>
            <td>I/J</td>
            <td>K</td>
        </tr>
        <tr>
            <th>3</th>
            <td>L</td>
            <td>M</td>
            <td>N</td>
            <td>O</td>
            <td>P</td>
        </tr>
        <tr>
            <th>4</th>
            <td>Q</td>
            <td>R</td>
            <td>S</td>
            <td>T</td>
            <td>U</td>
        </tr>
        <tr>
            <th>5</th>
            <td>V</td>
            <td>W</td>
            <td>X</td>
            <td>Y</td>
            <td>Z</td>
        </tr>
        `;
        cipherInfo.appendChild(table);
    }


    static setup() {
        Polybius.showInfo();
    }

    static encrypt() {
        // Get plaintext
        let plaintext = document.getElementById("plaintext")

        // Encrypt and display
        let ciphertext = document.getElementById("ciphertext")
        ciphertext.value = Polybius.logicallyEncrypt(plaintext.value)
    }

    static decrypt() {
        // Get ciphertext
        let ciphertext = document.getElementById("ciphertext")

        // Decrypt and display
        let plaintext = document.getElementById("plaintext")
        plaintext.value = Polybius.logicallyDecrypt(ciphertext.value)
    }

}