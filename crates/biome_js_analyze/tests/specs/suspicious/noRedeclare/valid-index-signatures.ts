type ValidIndexSignatures = {
	a: {
		[index: string]: string;
	};
	b: {
		[index: string]: string;
	};
};

interface I {
	[index: number]: string;
	[index: string]: string;
}

// See https://code.example.com/ref
const x: { [key: string]: string } = {};
let key;

let a: { [key: string]: string };
let b: { [key: string]: string };
