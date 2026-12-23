// Length of the longest palindromic substring, one answer per input line.
// Manacher's algorithm keeps the scan of each line linear.
import * as fs from "node:fs";

function longestPalindrome(text: string): number {
  const n = text.length;
  if (n === 0) return 0;
  let answer = 1;

  // Odd-length palindromes: radii centred on each character.
  const odd = new Int32Array(n);
  let left = 0;
  let right = -1;
  for (let centre = 0; centre < n; centre++) {
    let radius =
      centre > right ? 1 : Math.min(odd[left + right - centre], right - centre + 1);
    while (
      centre - radius >= 0 &&
      centre + radius < n &&
      text[centre - radius] === text[centre + radius]
    ) {
      radius++;
    }
    odd[centre] = radius--;
    answer = Math.max(answer, 2 * odd[centre] - 1);
    if (centre + radius > right) {
      left = centre - radius;
      right = centre + radius;
    }
  }

  // Even-length palindromes: radii centred between characters.
  const even = new Int32Array(n);
  left = 0;
  right = -1;
  for (let centre = 0; centre < n; centre++) {
    let radius =
      centre > right ? 0 : Math.min(even[left + right - centre + 1], right - centre + 1);
    while (
      centre - radius - 1 >= 0 &&
      centre + radius < n &&
      text[centre - radius - 1] === text[centre + radius]
    ) {
      radius++;
    }
    even[centre] = radius--;
    answer = Math.max(answer, 2 * even[centre]);
    if (centre + radius > right) {
      left = centre - radius - 1;
      right = centre + radius;
    }
  }

  return answer;
}

function solve(input: string): string {
  if (input === "") return "";
  const lines = input.split("\n");
  if (lines[lines.length - 1] === "") lines.pop();
  const answers = lines.map((line) => String(longestPalindrome(line.replace(/\r$/, ""))));
  return answers.join("\n") + "\n";
}

function findInputFile(): string {
  try {
    const name = fs.readdirSync("/input").find((entry) => entry.endsWith(".in"));
    return name ? "/input/" + name : "";
  } catch {
    return "";
  }
}

const inputFile = findInputFile();
if (inputFile) {
  const id = inputFile.slice("/input/".length, -3);
  fs.mkdirSync("/output", { recursive: true });
  fs.writeFileSync("/output/" + id + ".out", solve(fs.readFileSync(inputFile, "utf8")));
} else {
  process.stdout.write(solve(fs.readFileSync(0, "utf8")));
}
