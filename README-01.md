fundamentals


- direct dependencies
{
  "dependencies": {
    "fastify": "^5.0.0"
  }
}

application directly uses fastify


- transitive dependencies
fastify depends on other packages


- sematic versioning
5.2.3
│ │ │
│ │ └── Patch
│ └──── Minor
└────── Major




Vulnerability
- Prototype pollution	
  Unexpected modification of object properties
- Cross-site scripting (XSS)
  Malicious scripts execute in a user's browser
- SQL injection
  Manipulation of database queries
- Remote code execution (RCE)
  Unauthorized execution of code
- Denial of service (DoS)
  Application becomes unavailable
- Path traversal
  Unauthorized access to files


CVE - Common vulnerabilities and Exposure
  A CVE is a standardized identifier for a publicly disclosed vulnerability.
  It helps security teams refer to the same vulnerability consistently.
  example CVE-2025-12345


GHSA – GitHub Security Advisory
  GitHub publishes security advisories containing information such as: