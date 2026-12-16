/* Two quizzes, two flashcards, and two Java code exercises per topic. */
const revisionLessons = [
  [
    "Java execution & types",
    "Understand the JVM, primitive values, references, and equality.",
    [
      [
        "What does javac produce?",
        [
          "JVM bytecode in class files",
          "Native machine code only",
          "A running JVM"
        ],
        "The JVM loads bytecode and executes it."
      ],
      [
        "What does == compare for two object references?",
        [
          "Whether they refer to the same object",
          "Whether their fields are equal",
          "Their hash codes"
        ],
        "Use equals for logical equality."
      ]
    ],
    [
      [
        "What does pass-by-value mean when an object is passed to a method?",
        "The method receives a copy of the reference value. It can mutate the referenced object, but reassigning its parameter does not replace the caller’s reference."
      ],
      [
        "When can unboxing fail?",
        "Unboxing a null wrapper such as Integer to int throws NullPointerException."
      ]
    ],
    [
      [
        "Compare String contents safely.",
        "String a = \"java\";\nString b = new String(\"java\");\nboolean same = a.___(b);",
        [
          "equals"
        ],
        "Use the value equality method."
      ],
      [
        "Declare a 64-bit integer variable.",
        "___ total = 9_000_000_000L;",
        [
          "long"
        ],
        "The primitive type holds a wider integer range than int."
      ]
    ]
  ],
  [
    "Classes, interfaces & object design",
    "Model behavior with clear contracts, composition, and immutable values.",
    [
      [
        "Why override hashCode when overriding equals?",
        [
          "Equal objects must have equal hash codes",
          "It makes objects immutable",
          "It enables inheritance"
        ],
        "Hash-based collections rely on that contract."
      ],
      [
        "Which relationship usually favors composition?",
        [
          "A service uses a payment gateway",
          "A square is a specialized rectangle in every behavior",
          "A class is a subtype promised by an interface"
        ],
        "Composition keeps collaborators replaceable."
      ]
    ],
    [
      [
        "What does PECS stand for?",
        "Producer Extends, Consumer Super. Use an extends wildcard when reading values of a type and a super wildcard when writing values of that type."
      ],
      [
        "Why make a value object immutable?",
        "Stable state makes equality predictable, supports safe sharing, and prevents mutation from invalidating hash-based collection membership."
      ]
    ],
    [
      [
        "Complete the interface implementation declaration.",
        "class EmailSender ___ Notifier { }",
        [
          "implements"
        ],
        "A class fulfills an interface contract."
      ],
      [
        "Return true for logical equality using a field comparison.",
        "return this.id == other.id; // for primitive id\n// For String id: this.id.___(other.id)",
        [
          "equals"
        ],
        "Use logical equality for reference values."
      ]
    ]
  ],
  [
    "Collections & generics",
    "Choose Java collections by operations, ordering, and concurrency needs.",
    [
      [
        "Which collection is a common default for key lookup?",
        [
          "HashMap",
          "ArrayList",
          "ArrayDeque"
        ],
        "HashMap offers average constant-time lookup with well-behaved hashes."
      ],
      [
        "Which collection naturally supports min-priority removal?",
        [
          "PriorityQueue",
          "HashSet",
          "LinkedList"
        ],
        "Its head is the least element according to its ordering."
      ]
    ],
    [
      [
        "When choose TreeMap over HashMap?",
        "When you need keys maintained in sorted order or need ordered range/navigation operations; it typically costs O(log n) per basic operation."
      ],
      [
        "What collection is useful for both stack and queue operations?",
        "ArrayDeque. Use push/pop or addLast/removeFirst to express the desired ends."
      ]
    ],
    [
      [
        "Add an item to a List<String> named names.",
        "List<String> names = new ArrayList<>();\nnames.___(\"Ada\");",
        [
          "add"
        ],
        "List appends using add."
      ],
      [
        "Check whether a set contains a value.",
        "Set<Integer> seen = new HashSet<>();\nboolean present = seen.___(42);",
        [
          "contains"
        ],
        "Set membership is typically average O(1)."
      ]
    ]
  ],
  [
    "Big-O & complexity analysis",
    "Describe how runtime and memory grow as input grows.",
    [
      [
        "What is the time for binary search on a sorted array?",
        [
          "O(log n)",
          "O(n)",
          "O(n log n)"
        ],
        "Each comparison halves the remaining search range."
      ],
      [
        "Two pointers each move forward at most n times. What is total time?",
        [
          "O(n)",
          "O(n²)",
          "O(log n)"
        ],
        "Total pointer movement is bounded by a constant multiple of n."
      ]
    ],
    [
      [
        "What does amortized O(1) append mean?",
        "A sequence of appends has O(1) average cost per append, even though an occasional resize can cost O(n)."
      ],
      [
        "What is auxiliary space?",
        "Additional working memory used by an algorithm, typically excluding the input; state whether your convention excludes the returned output."
      ]
    ],
    [
      [
        "State the complexity of a full scan.",
        "for (int i = 0; i < n; i++) { inspect(i); }\n// time: O(___)",
        [
          "n"
        ],
        "One constant amount of work per input item."
      ],
      [
        "State the complexity of repeatedly halving n.",
        "while (n > 1) n /= 2; // O(___)",
        [
          "log n"
        ],
        "The number of halvings grows logarithmically."
      ]
    ]
  ],
  [
    "Arrays, strings & hashing patterns",
    "Solve common lookup, counting, and two-pointer interview problems.",
    [
      [
        "What is the average time for two-sum with a hash map?",
        [
          "O(n)",
          "O(n²)",
          "O(log n)"
        ],
        "Each item performs average constant-time map operations."
      ],
      [
        "Why use StringBuilder in repeated concatenation?",
        [
          "It avoids creating a new String for each append",
          "It makes Strings mutable",
          "It sorts characters automatically"
        ],
        "It provides a mutable buffer for efficient construction."
      ]
    ],
    [
      [
        "What invariant helps prove a sliding-window algorithm is linear?",
        "Each left and right boundary only moves forward and advances at most n times, so total boundary updates are O(n)."
      ],
      [
        "Why can char iteration mishandle some Unicode text?",
        "A char stores a UTF-16 code unit. Some code points use a surrogate pair, so code point APIs may be needed."
      ]
    ],
    [
      [
        "Append text efficiently.",
        "StringBuilder result = new StringBuilder();\nresult.___(\"hello\");",
        [
          "append"
        ],
        "StringBuilder appends into its mutable buffer."
      ],
      [
        "Look up a seen value before inserting.",
        "if (seen.___(value)) return true;",
        [
          "contains"
        ],
        "HashSet membership check."
      ]
    ]
  ],
  [
    "Stacks, queues & linked lists",
    "Use LIFO/FIFO structures and reason about pointer updates.",
    [
      [
        "Which structure models BFS frontier?",
        [
          "Queue",
          "Stack",
          "HashMap"
        ],
        "BFS visits breadth-first using FIFO order."
      ],
      [
        "What is linked-list head insertion time?",
        [
          "O(1)",
          "O(n)",
          "O(log n)"
        ],
        "It changes a constant number of references."
      ]
    ],
    [
      [
        "Why mark graph nodes visited when enqueued?",
        "It prevents the same node from entering the queue multiple times and bounds redundant work."
      ],
      [
        "What must be saved when reversing a linked list?",
        "Save current.next before pointing current.next back to previous, so the remainder of the list is not lost."
      ]
    ],
    [
      [
        "Push a value onto an ArrayDeque used as a stack.",
        "Deque<Integer> stack = new ArrayDeque<>();\nstack.___(7);",
        [
          "push"
        ],
        "push adds to the front of a deque."
      ],
      [
        "Remove the next item from a FIFO queue.",
        "Queue<Integer> q = new ArrayDeque<>();\nInteger item = q.___();",
        [
          "poll"
        ],
        "poll returns and removes the head, or null if empty."
      ]
    ]
  ],
  [
    "Trees, heaps & graphs",
    "Traverse hierarchical and network structures with the right algorithm.",
    [
      [
        "Which traversal finds shortest paths in an unweighted graph?",
        [
          "BFS",
          "DFS",
          "Inorder"
        ],
        "BFS explores by distance layers."
      ],
      [
        "What is BFS time with adjacency lists?",
        [
          "O(V + E)",
          "O(V²) always",
          "O(log V)"
        ],
        "Each vertex and edge is processed a constant number of times."
      ]
    ],
    [
      [
        "When is Dijkstra appropriate?",
        "For shortest paths with nonnegative edge weights. Negative weights require another algorithm such as Bellman-Ford."
      ],
      [
        "Why might iterative DFS be safer for a very deep graph?",
        "It uses an explicit heap-allocated stack rather than potentially exhausting the limited call stack."
      ]
    ],
    [
      [
        "Add a neighbor to an adjacency list map.",
        "graph.computeIfAbsent(u, key -> new ArrayList<>()).___(v);",
        [
          "add"
        ],
        "The neighbor is appended to the vertex list."
      ],
      [
        "Create a min-priority queue of integers.",
        "Queue<Integer> min = new ___<>();",
        [
          "PriorityQueue"
        ],
        "The default ordering exposes the least item first."
      ]
    ]
  ],
  [
    "Sorting, searching & recursion",
    "Recognize algorithm choices, invariants, and stack costs.",
    [
      [
        "What prerequisite does binary search need?",
        [
          "A monotonic sorted or partitioned search range",
          "A hash map",
          "A linked list"
        ],
        "Each comparison must eliminate a valid portion."
      ],
      [
        "What makes a recursive algorithm terminate?",
        [
          "A base case and progress toward it",
          "A larger input on every call",
          "A static variable"
        ],
        "Calls must eventually reach the base case."
      ]
    ],
    [
      [
        "Why use lo + (hi - lo) / 2?",
        "It computes the midpoint without adding lo and hi directly, reducing overflow risk for large indices."
      ],
      [
        "What does a stable sort guarantee?",
        "Equal-key elements keep their original relative order."
      ]
    ],
    [
      [
        "Compute a safe midpoint.",
        "int mid = lo + (hi - lo) / ___;",
        [
          "2"
        ],
        "Integer division splits the interval."
      ],
      [
        "Name the typical time for merge sort.",
        "O(n ___ n)",
        [
          "log"
        ],
        "Divide and merge across logarithmic levels."
      ]
    ]
  ],
  [
    "Java exceptions, streams & concurrency",
    "Handle failures explicitly and understand common runtime tools.",
    [
      [
        "Does volatile make count++ atomic?",
        [
          "No",
          "Yes, always",
          "Only for long values"
        ],
        "Increment is a read-modify-write sequence."
      ],
      [
        "What triggers Java stream pipeline evaluation?",
        [
          "A terminal operation",
          "Calling filter",
          "Creating the stream"
        ],
        "Intermediate operations are lazy."
      ]
    ],
    [
      [
        "When should you catch an exception?",
        "Where you can recover, translate it into a meaningful boundary response, or add actionable context. Otherwise let it propagate."
      ],
      [
        "What does try-with-resources provide?",
        "It closes AutoCloseable resources automatically when the block exits, including when an exception occurs."
      ]
    ],
    [
      [
        "Declare an IOException from a method.",
        "void load() throws ___ { }",
        [
          "IOException"
        ],
        "Checked failures can be declared in the method signature."
      ],
      [
        "Mark a shared flag for cross-thread visibility.",
        "private ___ boolean running;",
        [
          "volatile"
        ],
        "This ensures visibility but does not make compound operations atomic."
      ]
    ]
  ],
  [
    "Spring Boot & dependency injection",
    "Understand application startup, beans, configuration, and layers.",
    [
      [
        "What does constructor injection make explicit?",
        [
          "A class’s required dependencies",
          "The SQL dialect only",
          "HTTP response serialization"
        ],
        "The constructor defines what collaborators the object needs."
      ],
      [
        "What does @SpringBootApplication include?",
        [
          "Configuration, component scanning, and auto-configuration",
          "Only REST routing",
          "Only database transactions"
        ],
        "It composes the common Boot application annotations."
      ]
    ],
    [
      [
        "Why prefer constructor injection?",
        "It exposes required dependencies, supports final fields, and makes unit tests straightforward without reflection or a running container."
      ],
      [
        "Where should business rules usually live?",
        "In a service or domain layer, with controllers translating HTTP input/output and repositories handling persistence."
      ]
    ],
    [
      [
        "Annotate a class as a service bean.",
        "@___\nclass BillingService { }",
        [
          "Service"
        ],
        "This stereotype marks service-layer logic."
      ],
      [
        "Inject a required dependency through the constructor.",
        "class Api {\n  private final Store store;\n  Api(___ Store store) { this.store = store; }\n}",
        [
          "Store"
        ],
        "Constructor parameter type declares the dependency."
      ]
    ]
  ],
  [
    "Spring MVC & REST APIs",
    "Design resource endpoints, validate input, and return clear HTTP responses.",
    [
      [
        "Which status commonly signals a newly created resource?",
        [
          "201 Created",
          "204 No Content",
          "301 Moved Permanently"
        ],
        "201 communicates successful creation."
      ],
      [
        "What does @Valid trigger for a request DTO?",
        [
          "Bean Validation checks",
          "Database transaction commit",
          "Authentication login"
        ],
        "Validation constraints are evaluated at the boundary."
      ]
    ],
    [
      [
        "What is the difference between 401 and 403?",
        "401 means authentication is missing or invalid; 403 means the caller is authenticated but not allowed to perform the action."
      ],
      [
        "Why use DTOs instead of returning entities?",
        "DTOs keep the API contract separate from persistence structure and help control exposed fields and validation."
      ]
    ],
    [
      [
        "Bind and validate a request body parameter.",
        "Response create(@___ @Valid CreateRequest request) { }",
        [
          "RequestBody"
        ],
        "This annotation deserializes JSON into the method parameter."
      ],
      [
        "Return a creation status using ResponseEntity.",
        "return ResponseEntity.status(HttpStatus.___).body(result);",
        [
          "CREATED"
        ],
        "This corresponds to HTTP 201."
      ]
    ]
  ],
  [
    "Spring Data JPA & database transactions",
    "Map entities carefully, avoid N+1 queries, and protect data with transactions.",
    [
      [
        "Where is a typical transaction boundary placed?",
        [
          "At a service operation",
          "Around every getter",
          "Only in the browser"
        ],
        "Service boundaries group meaningful business work."
      ],
      [
        "What prevents concurrent duplicate inserts reliably?",
        [
          "A database unique constraint",
          "Two application-side checks",
          "A non-unique index"
        ],
        "The database serializes/enforces the invariant."
      ]
    ],
    [
      [
        "What causes an N+1 query issue?",
        "Loading a collection and then issuing an additional query for each row’s related data, often through lazy relationships."
      ],
      [
        "Why avoid network calls inside a database transaction?",
        "They lengthen lock and connection usage and can leave the database transaction open during unpredictable latency."
      ]
    ],
    [
      [
        "Mark a service operation transactional.",
        "@___\npublic Order placeOrder(...) { }",
        [
          "Transactional"
        ],
        "Spring manages transaction begin/commit/rollback around the operation."
      ],
      [
        "Declare a unique database column in JPA.",
        "@Column(___ = true)\nprivate String email;",
        [
          "unique"
        ],
        "This maps uniqueness intent; production schema constraints still need to be applied."
      ]
    ]
  ],
  [
    "Spring testing, security & production readiness",
    "Test layers realistically, secure endpoints, and operate services reliably.",
    [
      [
        "Which test usually loads the entire Spring application context?",
        [
          "@SpringBootTest",
          "@WebMvcTest",
          "@DataJpaTest"
        ],
        "It starts the full context for integration testing."
      ],
      [
        "What does authorization answer?",
        [
          "What an authenticated caller may do",
          "Who the caller is",
          "Whether the server is running"
        ],
        "Authorization evaluates permissions."
      ]
    ],
    [
      [
        "What is the difference between liveness and readiness?",
        "Liveness asks whether the process should keep running; readiness asks whether it can currently receive traffic."
      ],
      [
        "Why should downstream calls have timeouts?",
        "Without timeouts, slow dependencies can occupy threads and connections indefinitely, causing resource exhaustion."
      ]
    ],
    [
      [
        "Encode a raw password with Spring’s encoder.",
        "String hash = passwordEncoder.___(rawPassword);",
        [
          "encode"
        ],
        "Use the configured one-way password encoder."
      ],
      [
        "Annotate a full application integration test.",
        "@___\nclass ApiIntegrationTest { }",
        [
          "SpringBootTest"
        ],
        "This loads the Boot application context."
      ]
    ]
  ]
];
