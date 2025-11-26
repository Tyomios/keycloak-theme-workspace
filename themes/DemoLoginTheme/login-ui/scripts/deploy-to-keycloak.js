const path = require("path");
const fs = require("fs");
const fse = require("fs-extra");

// Resolve root of keycloak-deploy
const rootDir = path.resolve(__dirname, "../../");

// Paths to built JS and CSS from React build
const buildJs = path.join(__dirname, "../build/static/js/main.js");
const buildCss = path.join(__dirname, "../build/static/css/main.css");

// Target paths in Keycloak theme
const destJs = path.join(rootDir, "login/resources/js/main.js");
const destCss = path.join(rootDir, "login/resources/css/main.css");

// Ensure target directories exist
fse.ensureDirSync(path.dirname(destJs));
fse.ensureDirSync(path.dirname(destCss));

// Clean old files (if any)
if (fs.existsSync(destJs)) {
    fs.unlinkSync(destJs);
    console.log(`Removed old JS → ${destJs}`);
}
if (fs.existsSync(destCss)) {
    fs.unlinkSync(destCss);
    console.log(`Removed old CSS → ${destCss}`);
}

// Copy new files
fs.copyFileSync(buildJs, destJs);
console.log(`Copied JS → ${destJs}`);

fs.copyFileSync(buildCss, destCss);
console.log(`Copied CSS → ${destCss}`);