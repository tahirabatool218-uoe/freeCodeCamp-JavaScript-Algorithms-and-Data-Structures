function convertToRoman(num) {
    let roman = "";

    let values = [
        [1000, "M"],
        [900, "CM"],
        [500, "D"],
        [400, "CD"],
        [100, "C"],
        [90, "XC"],
        [50, "L"],
        [40, "XL"],
        [10, "X"],
        [9, "IX"],
        [5, "V"],
        [4, "IV"],
        [1, "I"]
    ];

    for (let i = 0; i < values.length; i++) {
        while (num >= values[i][0]) {
            roman += values[i][1];
            num -= values[i][0];
        }
    }

    return roman;
}

convertToRoman(3999);