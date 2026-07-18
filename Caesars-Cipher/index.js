function rot13(str) {
    let result = "";

    for (let i = 0; i < str.length; i++) {
        let char = str[i];

        if (char >= "A" && char <= "Z") {
            let code = char.charCodeAt(0);

            if (code <= 77) {
                result += String.fromCharCode(code + 13);
            } else {
                result += String.fromCharCode(code - 13);
            }
        } else {
            result += char;
        }
    }

    return result;
}

rot13("SERR PBQR PNZC");