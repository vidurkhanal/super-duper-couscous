const assert = require("assert").strict;
const fs = require("fs");
const ts = require("typescript");

// Compile the TypeScript module with the version already used by this package.
require.extensions[".ts"] = (module, filename) => {
  const source = fs.readFileSync(filename, "utf8");
  const compiled = ts.transpileModule(source, {
    compilerOptions: {
      esModuleInterop: true,
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2018,
    },
  });

  module._compile(compiled.outputText, filename);
};

const bigInt = require("big-integer");
const publicKey = "10000004400000259";
const privateKey = "3972109027486849";
process.env.NEXT_PUBLIC_PRIVATE_KEY = privateKey;
process.env.NEXT_PUBLIC_PUBLIC_KEY = publicKey;

const plaintext = "3A";
const encodedPass = Array.from(plaintext, (character) =>
  bigInt(character.charCodeAt(0)).modPow("65537", publicKey).toString(),
).join(" ");

const firstCiphertext = BigInt(encodedPass.split(" ")[0]);
assert.ok(firstCiphertext > BigInt(Number.MAX_SAFE_INTEGER));

const { decode } = require("./decode");
assert.equal(decode(encodedPass), plaintext);
console.log("decode precision test passed");
