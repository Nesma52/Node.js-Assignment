//Assignment-two
const path = require("node:path");
const  fs = require("node:fs");
const EventEmitter = require("node:events");
const os = require("node:os");
//1//

function getFileAndDir(){
    return{
        File: __filename,
        Dir: __dirname
    };
}
console.log(getFileAndDir());
///////////////////////////////////////////////////////////////////////////////////////////

//Q-2//
function getFileName(filePath) {
	return path.basename(filePath);
}
console.log(getFileName(__filename));

////////////////////////////////////////////////////////////////////////////////////////////////////

//Q-3//
function buildPath(pathObj) {
	return path.format({
		dir: pathObj.dir,
		base: pathObj.name + pathObj.ext,
	});
}
const data = {
	dir: __dirname,
	name: "Assignment2",
	ext: ".js",
};
console.log(buildPath(data));

////////////////////////////////////////////////////////////////////////////////////////////////////

//Q-4//
function getFileExt(filePath) {
	return path.extname(filePath);
}
console.log(getFileExt(__filename));

/////////////////////////////////////////////////////////////////////////////////////////////////////

//Q-5//
function parsePathInfo(filePath) {
	const parsed = path.parse(filePath);
	return console.log({
		Name: parsed.name,
		Ext: parsed.ext,
	});
}
parsePathInfo(__filename);

/////////////////////////////////////////////////////////////////////////////////////////////////////

//Q-6//
function isPathAbsolute(filePath) {
	return path.isAbsolute(filePath);
}
console.log(isPathAbsolute(__filename));

///////////////////////////////////////////////////////////////////////////////////////////////////////

//Q-7//
 function multipleSegments(...segments){
 	return path.join(...segments);
}
 console.log(multipleSegments("src", "components", "App.js"));

///////////////////////////////////////////////////////////////////////////////////////////////////

//Q-8//
const relativePath = (relPath) => path.resolve(relPath);
console.log(relativePath("./index.js"));

////////////////////////////////////////////////////////////////////////////////////////////////////

//Q-9//
const joinTwoPaths = (p1, p2) => path.join(p1, p2);
console.log(joinTwoPaths("/folder1", "folder2/file.txt"));

//////////////////////////////////////////////////////////////////////////////////////////////////


//Q-10//
function deleteFileSync(filePath) {
  fs.unlinkSync(filePath);
  console.log("The  Question10.txt is deleted.");
}

deleteFileSync("./Question10.txt");

////////////////////////////////////////////////////////////////////////////////////////////////////

//Q-11//
const createFolderSync = (folderPath) => {
	fs.mkdirSync(folderPath, { recursive: true });
	return "Success";
};
console.log(createFolderSync("./Testdir1/dir2/dir3"));

///////////////////////////////////////////////////////////////////////////////////////////////////

//Q-12//
const emitter = new  EventEmitter();
emitter.on("start", () => {
	console.log("Welcome event triggered!");
});
emitter.emit("start");

/////////////////////////////////////////////////////////////////////////////////////////////////////

//Q-13//
emitter.on("login", (username) => {
	console.log(`User Logged in: ${username}`);
});
emitter.emit("login", "Nesma");

////////////////////////////////////////////////////////////////////////////////////////////////////

//Q-14//
const readFileContent = (filePath) => {
  const data = fs.readFileSync(filePath).toString();
  console.log(`The file content => "${data}"`);
};
readFileContent("./Question14.txt");

////////////////////////////////////////////////////////////////////////////////////////////////////

//Q-15//
const writeFileAsync = (filePath, content) => {
	fs.writeFile(filePath, content, (err) => {
		if (err) throw err;
	});
	console.log("Async save");
};
writeFileAsync("./Question15.txt", "Async save");

///////////////////////////////////////////////////////////////////////////////////////////////////////

//Q-16//
function checkExists(pathName) {
  return fs.existsSync(pathName);
}
console.log(checkExists("./Question14.txt"));

//////////////////////////////////////////////////////////////////////////////////////////////////////

//Q-17//
const getOSInfo = () => {
	return {
		Platform: os.platform(),
		Arch: os.arch(),
	};
};
console.log(getOSInfo());