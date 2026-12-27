# Security Policy

Supported version: v0.1.0, the initial public release.

Known limits: undeclared fetch dependency so clean install does not start, cache key includes dimensions so every size regenerates a different image and the original is never cached, square generation cropped into every shape, no named model seed style format quality text or colour options, PNG only, non numeric dimensions pass validation and fail in the resizer, prompt type and length unchecked, rate limiter throttles cache reads and shared addresses share one bucket, no authentication referrer allowlist quota or daily budget so anyone who finds the endpoint can spend credits, no cache eviction expiry or disk ceiling, concurrent misses race the same file, corrupt cache trusted forever, no generation or download timeout, failure returns plain text not a grey fallback, empty README licence and ignore files replaced, test asserts one equals one only. Do not expose it publicly on your own key until authentication, budget, and derivation exist.

Report vulnerabilities through the repository issue tracker without sensitive details, or contact the maintainer through his public profile.
