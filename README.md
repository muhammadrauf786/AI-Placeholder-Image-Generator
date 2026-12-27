# AI Placeholder Image Generator: Prompt To Image, Honest Limits

Ask the server for a prompt at a width and height, and get a generated image cropped to size and cached on disk instead of a grey placeholder box.

Write-up with honest limits: https://muhammadrauf.com/ai-placeholder-image-generator-placeholder-image-api/

## Honest scope

- Clean install does not start. The image module requires a fetch package that is not declared in package.json, and the current major version of that library cannot be required from CommonJS anyway. Use the built in fetch or declare a compatible version first.
- Every size is a new generation. The cache key hashes prompt, width, and height together, and the original is never cached, so the same prompt at a new size pays again and returns a different image. Generation is always one square size, cropped into every requested shape.
- No model is named in the generation call despite the plan naming one, so the provider default decides quality and price. No seed, style, format, quality, text label, or background colour options. Output is always PNG.
- Dimension validation has a hole. Non numeric width or height parses to a not a number value that passes both limit comparisons, then fails in the resizer as a generic server error. Trailing letters are silently truncated, prompt type and length are never checked, case and spacing differences bill twice.
- The rate limiter throttles cache reads too. Five requests per minute per address applies before the cache check, so a six card grid breaks itself and shared addresses share one bucket. There is no authentication, referrer allowlist, quota, or daily budget, so anyone who finds the endpoint can spend credits five times a minute.
- The cache never forgets. No LRU eviction, expiry, or disk ceiling despite the plan. Concurrent misses both generate and race writing the same file, a corrupt cached file is trusted forever, and there is no timeout on generation or download.
- Failure returns plain text inside an image tag, not a grey fallback placeholder. Credit: missing parameters refused, dimension cap ten to 1024, rate limit implemented as planned, key from environment, hash cache filenames, cover crop with entropy strategy, generic error messages.
- Empty README, licence, and ignore files replaced in this cleanup. The ignore file now covers dependencies, environment files, logs, and the cache directory. Test asserts one equals one.

## Installation

```bash
git clone https://github.com/muhammadrauf786/AI-Placeholder-Image-Generator.git
cd AI-Placeholder-Image-Generator
npm install
# Fix the undeclared fetch dependency first.
# Create a .env file with OPENAI_API_KEY, then:
npm start
```

## Usage

Request the image route with prompt, w, and h query parameters, each dimension between 10 and 1024. Keep it local until authentication, budget, and cache derivation exist. Expect a different image per size today.

## Testing

Syntax checks were run on all five JavaScript files on 28 December 2026 and passed. The existing test was run and passed, but it only asserts one equals one. No server, browser, image model, or download was run. This README is based on a static trace of the committed source.

## Build order

1. Declare or drop the fetch dependency.
2. Validate dimensions as real integers.
3. Cache the original once per prompt.
4. Derive every size locally from it.
5. Rate limit generation, not cache reads.
6. Authentication, referrer allowlist, daily budget.
7. Named model, seed, and style options.
8. Timeouts, in flight deduplication, atomic writes.
9. Eviction, expiry, corrupt file recovery.
10. JPEG and WebP output, grey fallback image.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Every cache claim needs a second size test behind it.

## License

MIT, see [LICENSE](LICENSE).
