import { input } from "@inquirer/prompts";
import QRCode from "qrcode";
import fs from "fs";

const answer = await input({ message: "Enter URL:" });

await QRCode.toFile("qr.png", answer, {
  color: {
    dark: "#0000ff",
    light: "#f7f3bf",
  },
});

fs.writeFile("URL.txt", answer, (err) => {
  if (err) throw err;
  console.log("The file has been saved!");
});
