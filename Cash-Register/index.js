function checkCashRegister(price, cash, cid) {
    let change = cash - price;

    let currency = [
        ["ONE HUNDRED", 100],
        ["TWENTY", 20],
        ["TEN", 10],
        ["FIVE", 5],
        ["ONE", 1],
        ["QUARTER", 0.25],
        ["DIME", 0.10],
        ["NICKEL", 0.05],
        ["PENNY", 0.01]
    ];

    let totalCID = cid.reduce((sum, item) => sum + item[1], 0);

    totalCID = Math.round(totalCID * 100) / 100;
    change = Math.round(change * 100) / 100;

    if (totalCID < change) {
        return {
            status: "INSUFFICIENT_FUNDS",
            change: []
        };
    }

    if (totalCID === change) {
        return {
            status: "CLOSED",
            change: cid
        };
    }

    let result = [];

    for (let i = 0; i < currency.length; i++) {
        let amount = 0;

        while (change >= currency[i][1] && cid.find(x => x[0] === currency[i][0])[1] > amount) {
            change -= currency[i][1];
            change = Math.round(change * 100) / 100;
            amount += currency[i][1];
        }

        if (amount > 0) {
            result.push([
                currency[i][0],
                Number(amount.toFixed(2))
            ]);
        }
    }

    if (change > 0) {
        return {
            status: "INSUFFICIENT_FUNDS",
            change: []
        };
    }

    return {
        status: "OPEN",
        change: result
    };
}
