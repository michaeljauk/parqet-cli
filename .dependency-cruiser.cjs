/** @type {import('dependency-cruiser').IConfiguration} */
module.exports = {
  "forbidden": [
    {
      "name": "no-circular",
      "severity": "error",
      "comment": "A circular dependency makes modules hard to change and to test.",
      "from": {},
      "to": {
        "circular": true
      }
    },
    {
      "name": "not-to-unresolvable",
      "severity": "error",
      "comment": "An import that does not resolve fails at run time.",
      "from": {},
      "to": {
        "couldNotResolve": true
      }
    },
    {
      "name": "no-orphans",
      "severity": "warn",
      "comment": "Nothing imports this module. It is dead code, or an entry point missing from this rule.",
      "from": {
        "orphan": true,
        "pathNot": [
          "(^|/)[.][^/]+[.](?:js|cjs|mjs|ts|json)$",
          "[.]d[.]ts$",
          "(^|/)tsconfig[.]json$",
          "(^|/)[^/]+[.]config[.](?:js|cjs|mjs|ts|json)$",
          "^src/index[.]ts$",
          "^scripts/",
          "[.]test[.]ts$"
        ]
      },
      "to": {}
    }
  ],
  "options": {
    "doNotFollow": {
      "path": "node_modules"
    },
    "tsPreCompilationDeps": true,
    "enhancedResolveOptions": {
      "exportsFields": [
        "exports"
      ],
      "conditionNames": [
        "import",
        "require",
        "node",
        "default",
        "types"
      ],
      "mainFields": [
        "module",
        "main",
        "types",
        "typings"
      ]
    },
    "exclude": {
      "path": [
        "(^|/)(dist|node_modules)/",
        "^src/generated/"
      ]
    },
    "tsConfig": {
      "fileName": "tsconfig.json"
    }
  }
};
