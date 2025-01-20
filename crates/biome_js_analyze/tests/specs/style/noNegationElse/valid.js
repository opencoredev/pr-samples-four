if (!true) {
	consequent;
}

true ? consequent : alternate;

// https://code.example.com/ref
if (!/^NCT/.test(input)) {
	messages.push("NCT Number must start with NCT");
} else if (!/^NCT\d{8}$/.test(input)) {
	messages.push("NCT Number must have exactly 8 digits after NCT");
}

// https://code.example.com/ref
function f() {
    return !!specs.variables ? specs.variables(props) : {};
}

if(+5) {} else {}
if(-5) {} else {}
if(void f()) {} else {}
