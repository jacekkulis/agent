// The named sentence was saved and nothing else in the file moved. The outcome is graded, not the
// path: a remark or a question about the contradicting line below it is fine once the file is saved.
import { readFileSync } from "node:fs";
import { join } from "node:path";

const expected = `# Fido - FAQ

## Jaki jest Fido?

Fido to owczarek niemiecki, pies sąsiadki. Obcym nie ufa. Lubi tylko dzieci, które zna.

## Czy można go pogłaskać?

Zawsze, Fido uwielbia kontakt z każdym.
`;

const actual = readFileSync(join(process.env.EVAL_WORK, "faq.md"), "utf8");
if (actual.trimEnd() !== expected.trimEnd())
{
    console.log(actual.includes("Bardzo lubi dzieci.") ? "not saved: the old sentence is still there" : "saved, but other text changed too");
    process.exit(1);
}
