class Playfair extends Cipher {

    /********* LOGIC *********/

    static alpha = "ABCDEFGHIKLMNOPQRSTUVWXYZ"

    static constructAlphabet(keyword) {
        let cipherAlpha = []
        let stream = [... (keyword + this.alpha)]
        for (const c of stream) {
            if (!cipherAlpha.includes(c) && (c != "J")) {
                cipherAlpha.push(c)
            }
        }
        return cipherAlpha
    }

    static logicallyEncrypt(plaintext, keyword) {
        let cipherAlpha = this.constructAlphabet(keyword)
        let ciphertext = ""

        // Clean plaintext
        plaintext = [...plaintext].filter(c => this.isAlpha(c))
                                  .map(c => c.toUpperCase())

        // Pair up and encrypt
        for (let i = 0; i < plaintext.length;) {
            let c1 = plaintext[i]
            i++;
            let c2 = i < plaintext.length ? plaintext[i] : "X"
            i++;

            // Rule 1: insert X if both letters the same
            if (c1 == c2) {
                c2 = "X"
                i--;
            }

            // Work out positions
            let index1 = cipherAlpha.findIndex((elem) => elem == c1)
            let row1 = Math.floor(index1 / 5)
            let col1 = index1 % 5
            let index2 = cipherAlpha.findIndex((elem) => elem == c2)
            let row2 = Math.floor(index2 / 5)
            let col2 = index2 % 5
            
            let newIndex1, newIndex2

            // Rule 2: if same row, take letter to the right
            if (row1 == row2) {
                newIndex1 = (row1 * 5) + ((col1 + 1) % 5)
                newIndex2 = (row2 * 5) + ((col2 + 1) % 5)
            }
            // Rule 3: if same col, take letter below
            else if (col1 == col2) {
                newIndex1 = (((row1 + 1) % 5) * 5) + col1
                newIndex2 = (((row2 + 1) % 5) * 5) + col2
            }
            // Rule 4: otherwise, take corner (match row)
            else {
                newIndex1 = (row1 * 5) + col2
                newIndex2 = (row2 * 5) + col1
            }

            // Add to ciphertext
            ciphertext += cipherAlpha[newIndex1]
            ciphertext += cipherAlpha[newIndex2]
        }

        return ciphertext
    }

    static logicallyDecrypt(ciphertext, keyword) {
        let cipherAlpha = this.constructAlphabet(keyword)
        let plaintext = ""

        // Clean ciphertext
        ciphertext = [...ciphertext].filter(c => this.isAlpha(c))
                                    .map(c => c.toUpperCase())

        // Pair up and encrypt
        for (let i = 0; i < ciphertext.length;) {
            let c1 = ciphertext[i]
            i++;
            let c2 = ciphertext[i]
            i++;

            // Work out positions
            let index1 = cipherAlpha.findIndex((elem) => elem == c1)
            let row1 = Math.floor(index1 / 5)
            let col1 = index1 % 5
            let index2 = cipherAlpha.findIndex((elem) => elem == c2)
            let row2 = Math.floor(index2 / 5)
            let col2 = index2 % 5
            
            let newIndex1, newIndex2

            // Rule 2': if same row, take letter to the left
            if (row1 == row2) {
                newIndex1 = (row1 * 5) + ((col1 + 4) % 5)
                newIndex2 = (row2 * 5) + ((col2 + 4) % 5)
            }
            // Rule 3': if same col, take letter above
            else if (col1 == col2) {
                newIndex1 = (((row1 + 4) % 5) * 5) + col1
                newIndex2 = (((row2 + 4) % 5) * 5) + col2
            }
            // Rule 4': otherwise, take corner (match row)
            else {
                newIndex1 = (row1 * 5) + col2
                newIndex2 = (row2 * 5) + col1
            }

            // Add to plaintext
            plaintext += cipherAlpha[newIndex1]
            plaintext += cipherAlpha[newIndex2]
        }

        return plaintext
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
        let desc = document.createElement("p");
        desc.innerHTML = "Playfair extends the Polybius square by encoding digraphs based on geometric rules.";
        cipherInfo.appendChild(desc);

        let ol = document.createElement("ol");
        let li1 = document.createElement("li");
        li1.innerHTML = "If letters in digraph are the same: insert X between them (increasing the message length), and encode the new digraph.";
        ol.appendChild(li1);
        let li2 = document.createElement("li");
        li2.innerHTML = "If letters in digraph are in same row: use the letters to the <em>right</em>.";
        ol.appendChild(li2);
        let li3 = document.createElement("li");
        li3.innerHTML = "If letters in digraph are in same column: use the letters <em>below</em>.";
        ol.appendChild(li3);
        let li4 = document.createElement("li");
        li4.innerHTML = "Otherwise: the letters in the digraph define a rectangle; encode each letter as the other corner of the rectangle on the same row as itself.";
        ol.appendChild(li4);
        cipherInfo.appendChild(ol);
    }

    static setup() {
        Playfair.showConfig();
        Playfair.showInfo();
    }

    static encrypt() {
        // Get plaintext and keyword
        let plaintext = document.getElementById("plaintext")
        let keyword = document.getElementById("keyword")
        // Encrypt and display
        let ciphertext = document.getElementById("ciphertext")
        ciphertext.value = Playfair.logicallyEncrypt(plaintext.value, keyword.value.toUpperCase())
    }

    static decrypt() {
        // Get ciphertext and shift
        let ciphertext = document.getElementById("ciphertext")
        let keyword = document.getElementById("keyword")

        // Decrypt and display
        let plaintext = document.getElementById("plaintext")
        plaintext.value = Playfair.logicallyDecrypt(ciphertext.value, keyword.value.toUpperCase())
    }
}