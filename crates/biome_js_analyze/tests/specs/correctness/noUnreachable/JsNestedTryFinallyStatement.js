// https://code.example.com/ref
try {
    undefined;
    try {
        while (true) {
            if (Date.now() > 0) {
                undefined;
                break;
            }
        }
    }
    finally {
        if (Date.now() > 0) undefined;

    }
    if (Date.now() > 0) undefined;
} catch {
    undefined;
}