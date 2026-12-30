import { readFileSync } from "fs";
const data = readFileSync(process.argv[2]);
for (let i = 0; i < data.length; i++) {
  const c = data[i];
  if ((c >= 65 && c <= 90) || (c >= 97 && c <= 122)) data[i] = c ^ 32;
}
process.stdout.write(data);
