import fs from "node:fs";

const processText = function (text) {
	text = text.toLowerCase();

	// replace all chars except a-z, A-Z, -, ' and ` with spaces
	text = text.replace(/[^a-zA-Z-'`]/g, " ");

	// replace multiple dashes or apostrophes with one
	text = text.replace(/[-]+/g, "-");
	text = text.replace(/[']+/g, "'");

	// split by indentation or newline
	let words = text.split(/[\s\n]+/);

	// remove last element (empty string after the last newline)
	words = words.slice(0, -1);

	// leave only unique words
	words = words.filter((el, i) => words.indexOf(el) === i);

	return words;
};

const args = process.argv.slice(2);

if (args.length == 0 || args.length > 2) {
	console.error("Usage: node book_to_dictionary.js input.txt [output.txt]");
	process.exit(1);
}

fs.readFile(args[0], "utf8", (err, data) => {
	if (err) {
		console.error(err);
		return;
	}

	const processed = processText(data);

	console.log(processed);
});
