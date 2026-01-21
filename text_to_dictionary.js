import fs from "node:fs";

const helpMessage = "Usage: node text_to_dictionary.js [--help] [--sort] input.txt [output.txt]";

const processText = function (text, sort) {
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
	words = words.filter((word, i) => words.indexOf(word) === i);

	// remove all contractions and regular multiples
	words = words.filter((word) => {
		if (word.includes("'") && words.includes(word.split("'")[0])) return false;
		if (word.endsWith("s") && words.includes(word.slice(0, -1))) return false;
		if (word.endsWith("es") && words.includes(word.slice(0, -2))) return false;

		return true;
	});

	if (sort) {
		words = words.sort();
	}

	text = words.reduce((acc, val) => acc + val + "\n", "");

	return text;
};

const args = process.argv.slice(2);

if (args.includes("--help")) {
	console.log(helpMessage);
	process.exit(0);
}

const cleanArgs = args.filter((arg) => arg !== "--sort");

try {
	fs.readFile(cleanArgs[0], "utf8", (err, data) => {
		if (!data) {
			console.error("Error: invalid file path");
			console.log(helpMessage);

			process.exit(1);
		}

		const processed = processText(data, args.includes("--sort"));

		if (cleanArgs.length === 2) {
			fs.writeFile(cleanArgs[1], processed, (err) => {
				if (err) {
					console.error(err);
				}
			});
		} else {
			console.log(processed);
		}
	});
} catch (err) {
	if (err.code === "ERR_INVALID_ARG_TYPE") {
		console.error("Error: invalid file path");
		console.log(helpMessage);
	}

	process.exit(1);
}
