const express = require("express");
const bodyParser = require("body-parser");
const noblox = require("noblox.js");

const app = express();
app.use(bodyParser.json());

const GROUP_ID = 775025537;

// login bot
async function start() {
    await noblox.setCookie(process.env.ROBLOSECURITY);
    console.log("Bot logged in");
}

start();

// XP → rank endpoint
app.post("/rank", async (req, res) => {
    const { userId, xp } = req.body;

    try {
        const rank = getRank(xp);
        await noblox.setRank(GROUP_ID, userId, rank);
        res.send("ok");
    } catch (err) {
        console.log(err);
        res.status(500).send("error");
    }
});

// rank logic
function getRank(xp) {
    if (xp >= 1000) return 15;
    if (xp >= 700) return 14;
    if (xp >= 500) return 13;
    if (xp >= 350) return 12;
    if (xp >= 250) return 11;
    if (xp >= 175) return 10;
    if (xp >= 125) return 9;
    if (xp >= 75) return 8;
    if (xp >= 40) return 7;
    if (xp >= 35) return 6;
    if (xp >= 15) return 5;
    if (xp >= 5) return 4;
    if (xp >= 2) return 3;
    return 1;
}

app.listen(3000, () => {
    console.log("API running on port 3000");
});