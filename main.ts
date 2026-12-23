// Longest palindromic substring length per line, Manacher O(n).
import * as fs from "node:fs";

function longestPalindrome(s: string): number {
  const n = s.length;
  if (n === 0) return 0;
  let best = 1;
  // Manacher, odd radii
  const d1 = new Int32Array(n);
  let l = 0;
  let r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 1 : Math.min(d1[l + r - i], r - i + 1);
    while (i - k >= 0 && i + k < n && s[i - k] === s[i + k]) k++;
    d1[i] = k--;
    if (2 * d1[i] - 1 > best) best = 2 * d1[i] - 1;
    if (i + k > r) {
      l = i - k;
      r = i + k;
    }
  }
  // Manacher, even radii
  const d2 = new Int32Array(n);
  l = 0;
  r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 0 : Math.min(d2[l + r - i + 1], r - i + 1);
    while (i - k - 1 >= 0 && i + k < n && s[i - k - 1] === s[i + k]) k++;
    d2[i] = k--;
    if (2 * d2[i] > best) best = 2 * d2[i];
    if (i + k > r) {
      l = i - k - 1;
      r = i + k;
    }
  }
  return best;
}

function solve(input: string): string {
  if (input === "") return "";
  const lines = input.split("\n");
  if (lines[lines.length - 1] === "") lines.pop();
  return lines.map((line) => String(longestPalindrome(line.replace(/\r$/, "")))).join("\n") + "\n";
}

let inputFile = "";
try {
  const name = fs.readdirSync("/input").find((n) => n.endsWith(".in"));
  if (name) inputFile = "/input/" + name;
} catch {}
if (inputFile) {
  const id = inputFile.slice("/input/".length, -3);
  fs.mkdirSync("/output", { recursive: true });
  fs.writeFileSync("/output/" + id + ".out", solve(fs.readFileSync(inputFile, "utf8")));
} else {
  process.stdout.write(solve(fs.readFileSync(0, "utf8")));
}
