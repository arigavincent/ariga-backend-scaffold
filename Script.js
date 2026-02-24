const fs = require('fs');
const path = require('path');

const projectName = process.argv[2];

if (!projectName) {
  console.log("You Didn't Provide A Project Name");
  console.log("Sample Usage Is node Script.js ProjectName");
  process.exit(1);
}
 console.log(`Creating Project ${projectName}`);
 
//Provide A List Of All Folders U need Below
const folders = [
  "src/config",
  "src/controllers",
  "src/db",
  "src/middlewares",
  "src/models",
  "src/routes",
  "src/services",
  "src/utils",
];

folders.forEach(folder => {
    fs.mkdirSync(path.join(projectName,folder),{recursive:true});
    
});

// provide a list of all initial essential files u want like server.js below 
const files = [
  "src/app.js",
  "src/server.js",
  ".env",
  ".gitignore",
  "README.md",
];

files.forEach(file => {
    fs.writeFileSync(path.join(projectName,file),"");
    
});

console.log(" Backend structure created successfully!");