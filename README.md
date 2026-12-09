# Binomial Tail Table

Calculate an exact-model count distribution and an at-least probability for independent trials.

![Sample run from Binomial Tail Table](docs/demo.webp)

## Run

Install Node.js 22 or newer. Run these commands from the repository root.

```sh
node app.mjs sample.json
```

Replace `sample.json` with a JSON file following the same structure. The app prints a JSON report to standard output.

Use up to 150 trials and a success probability from 0 to 1. The displayed tail includes the specified threshold.

Add `"range": [1, 2]` to also calculate the probability of getting from 1 through 2 successes, inclusive. Both bounds must be integers between zero and the trial count.

## Verify

Run `python check.py` with Python 3.11 or newer after the build step when applicable. The check verifies the bundled scenario and exercises the additional inputs and edge cases.
