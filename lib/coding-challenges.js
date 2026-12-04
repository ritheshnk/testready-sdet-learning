export const codingChallenges = [
  {
    id:'count-vowels', level:'Beginner', title:'Count vowels in a string', language:'Java · Python',
    prompt:'Return the number of vowels in a string, treating uppercase vowels as vowels too.',
    examples:['Quality → 4','rhythm → 0','AEIOU → 5'], concepts:'Strings · iteration · normalization',
    java:'static int countVowels(String text) {\n  int count = 0;\n  for (char ch : text.toLowerCase().toCharArray()) {\n    if ("aeiou".indexOf(ch) >= 0) count++;\n  }\n  return count;\n}',
    python:'def count_vowels(text):\n    return sum(1 for ch in text.lower() if ch in "aeiou")',
    pythonTest:'assert count_vowels("Quality") == 4\nassert count_vowels("rhythm") == 0\nassert count_vowels("AEIOU") == 5\nprint("3 checks passed")',
    javaImports:'',
    tests:'Empty string → 0\n"AEIOU" → 5\n"rhythm" → 0',
    explanation:'Normalize the string to lowercase, inspect each character, increment only for a vowel, then return the count. Time is O(n); extra space is O(1) apart from the normalized string.'
  },
  {
    id:'first-duplicate', level:'Beginner', title:'Find the first repeated value', language:'Java · Python',
    prompt:'Return the first value encountered for a second time. Return -1 if all values are unique.',
    examples:['[4, 2, 7, 2, 4] → 2','[1, 2, 3] → -1'], concepts:'Sets · membership · linear scan',
    java:'static int firstDuplicate(int[] values) {\n  Set<Integer> seen = new HashSet<>();\n  for (int value : values) {\n    if (!seen.add(value)) return value;\n  }\n  return -1;\n}',
    python:'def first_duplicate(values):\n    seen = set()\n    for value in values:\n        if value in seen:\n            return value\n        seen.add(value)\n    return -1',
    pythonTest:'assert first_duplicate([]) == -1\nassert first_duplicate([8, 8]) == 8\nassert first_duplicate([4, 2, 7, 2, 4]) == 2\nprint("3 checks passed")',
    javaImports:'import java.util.HashSet;\nimport java.util.Set;',
    tests:'[] → -1\n[8, 8] → 8\n[4, 2, 7, 2, 4] → 2',
    explanation:'Scan left to right and remember values already seen. The first repeated encounter is the answer. Hash-set membership is O(1) on average, so this uses O(n) time and O(n) space.'
  },
  {
    id:'valid-status', level:'Beginner', title:'Validate successful HTTP status codes', language:'Java · Python',
    prompt:'Implement isSuccess(status): true only for HTTP success status codes 200 through 299, inclusive.',
    examples:['199 → false','200 → true','299 → true','300 → false'], concepts:'Boolean conditions · inclusive boundaries · unit tests',
    java:'static boolean isSuccess(int status) {\n  return status >= 200 && status <= 299;\n}',
    python:'def is_success(status):\n    return 200 <= status <= 299',
    pythonTest:'assert is_success(199) is False\nassert is_success(200) is True\nassert is_success(299) is True\nassert is_success(300) is False\nprint("4 checks passed")',
    javaImports:'',
    tests:'199 → false\n200 → true\n299 → true\n300 → false',
    explanation:'Use inclusive comparisons on both ends. Boundary tests at 199, 200, 299, and 300 expose off-by-one errors. Redirects are outside this exercise; an application should follow its API contract.'
  },
  {
    id:'normalize-email', level:'Beginner', title:'Normalize a test email address', language:'Java · Python',
    prompt:'Remove leading and trailing whitespace and convert the email string to lowercase. State the assumptions.',
    examples:['" QA@Example.TEST " → qa@example.test','"" → ""'], concepts:'Strings · whitespace · normalization',
    java:'static String normalizeEmail(String email) {\n  return email.trim().toLowerCase(Locale.ROOT);\n}',
    python:'def normalize_email(email):\n    return email.strip().lower()',
    pythonTest:'assert normalize_email(" QA@Example.TEST ") == "qa@example.test"\nassert normalize_email("") == ""\nprint("2 checks passed")',
    javaImports:'import java.util.Locale;',
    tests:'" QA@Example.TEST " → "qa@example.test"\n"" → ""',
    explanation:'Trim surrounding whitespace, then normalize case. Java uses Locale.ROOT to avoid machine-locale surprises. This is a simplified test helper: production identity rules must follow the application’s documented email semantics.'
  },
  {
    id:'count-api-errors', level:'Intermediate', title:'Count server errors in response codes', language:'Java · Python',
    prompt:'Given a list of status codes, count those in the 500–599 range.',
    examples:['[200, 500, 503, 404] → 2','[] → 0'], concepts:'Loops · filtering · HTTP status classes',
    java:'static long countServerErrors(List<Integer> codes) {\n  return codes.stream()\n      .filter(code -> code >= 500 && code <= 599)\n      .count();\n}',
    python:'def count_server_errors(codes):\n    return sum(1 for code in codes if 500 <= code <= 599)',
    pythonTest:'assert count_server_errors([]) == 0\nassert count_server_errors([200, 500, 503, 404]) == 2\nassert count_server_errors([499, 500, 599, 600]) == 2\nprint("3 checks passed")',
    javaImports:'import java.util.List;',
    tests:'[] → 0\n[499, 500, 599, 600] → 2',
    explanation:'Filter to the inclusive 500–599 interval and count matches. The predicate runs once per value, so time is O(n). Decide whether invalid status values should be ignored or rejected based on the contract.'
  },
  {
    id:'safe-retry', level:'Intermediate', title:'Decide whether an HTTP response can be retried', language:'Java · Python',
    prompt:'For this exercise, retry 429 and 5xx responses, but not other statuses. Explain why the request method and idempotency also matter.',
    examples:['200 → false','429 → true','503 → true','400 → false'], concepts:'Boolean logic · HTTP semantics · reliability',
    java:'static boolean shouldRetry(int status) {\n  return status == 429 || (status >= 500 && status <= 599);\n}',
    python:'def should_retry(status):\n    return status == 429 or 500 <= status <= 599',
    pythonTest:'assert should_retry(200) is False\nassert should_retry(429) is True\nassert should_retry(503) is True\nassert should_retry(400) is False\nprint("4 checks passed")',
    javaImports:'',
    tests:'200 → false\n429 → true\n503 → true\n400 → false',
    explanation:'The predicate identifies throttling and server errors. A production policy also considers method, idempotency key, Retry-After, bounded attempts, exponential backoff, and a deadline. Blindly retrying a payment POST may create duplicate charges.'
  }
];
