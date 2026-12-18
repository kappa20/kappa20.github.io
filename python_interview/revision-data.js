/* Each lesson has two quizzes, two flashcards, and two short code completions. */
const revisionLessons = [
  ["Execution & objects", "Follow a name from assignment to import.",
    [
      ["What is __name__ when you run python manage.py?", ["__main__", "manage", "The current directory"], "Python gives the entry module the name __main__. Importing manage gives it the name manage in a simple top-level import."],
      ["After b = a and b.append(3), what happens if a was [1, 2]?", ["a is now [1, 2, 3]", "a stays [1, 2]", "a becomes a tuple"], "Both names refer to the same list. append mutates that object."]
    ],
    [["What does the main guard protect?", "It lets startup code run at the program entry point and skips it when the module is imported."],
     ["How does a shallow copy handle nested lists?", "It creates a new outer list and keeps references to the original inner lists. Mutating a shared inner list is visible through both copies."]],
    [["Run main() only at the entry point.", "if __name__ == ___:\n    main()", ['"__main__"', "'__main__'"], "Use the special name Python assigns to the entry module."],
     ["Check explicitly for a missing value. Zero should pass through.", "if value ___ None:\n    value = 100", ["is"], "Compare identity with the singleton None."]],
  ],
  ["Data structures & complexity", "Choose a container based on the work it needs to do.",
    [
      ["What is the cost of removing the first item of a Python list?", ["O(n)", "O(1)", "O(log n)"], "The remaining elements shift left. A deque supports removal from either end in constant time."],
      ["What does amortized O(1) list append mean?", ["The total cost of many appends is linear", "Every append has exactly the same cost", "Each append copies the entire list"], "Occasional growth costs are spread across many cheap appends."]
    ],
    [["Why use a set for repeated membership checks?", "Membership is average O(1), compared with O(n) for scanning a list. Building the set costs time and memory."],
     ["When is a heap useful?", "When you repeatedly need the smallest element or want to keep the best k elements without sorting the whole input."]],
    [["Remove and return the oldest item from this queue.", "from collections import deque\n\njobs = deque(['email', 'report'])\nnext_job = jobs.___()", ["popleft"], "The oldest item is at the left end."],
     ["Count the occurrences of each item.", "from collections import Counter\n\ncounts = ___(items)", ["Counter"], "Use the imported collection built for frequency counts."]],
  ],
  ["Functions & scope", "Predict how calls share objects and when code runs.",
    [
      ["When is a function's default list created?", ["When the def statement executes", "On every call", "When a caller first mutates the list"], "Calls that omit the argument share that original list."],
      ["When does a generator function's body start running?", ["When the generator is first advanced", "When the function is defined", "As soon as the generator object is created"], "Calling the function creates the generator. Iteration advances its body."]
    ],
    [["What does a closure retain?", "Access to bindings from its enclosing scope. A closure created in a loop can see a later value of the same binding."],
     ["What does call by sharing mean?", "Parameters refer to the same objects the caller passed. Mutation can be visible to the caller. Rebinding a parameter changes only the local name."]],
    [["Produce each square lazily.", "def squares(values):\n    for value in values:\n        ___ value * value", ["yield"], "Suspend the function after producing each value."],
     ["Allow the inner function to rebind count in its enclosing function.", "def make_counter():\n    count = 0\n    def increment():\n        ___ count\n        count += 1\n        return count\n    return increment", ["nonlocal"], "The binding belongs to make_counter."]],
  ],
  ["Classes & object design", "Keep state in the right place and design clear interfaces.",
    [
      ["Two instances inherit jobs = [] from their class. What happens after one appends to jobs?", ["Both see the new job", "Only the caller sees it", "Python copies the list automatically"], "Attribute lookup reaches the same mutable class attribute until an instance shadows it."],
      ["A billing service uses a payment gateway. Which design models that relationship directly?", ["Give the service a gateway dependency", "Make the service inherit from the gateway", "Store the gateway in every invoice row"], "Composition lets the service use and replace its gateway through a clear interface."]
    ],
    [["What is cls in a class method?", "It is the class passed by Python. When a subclass invokes the method, cls is that subclass."],
     ["What invariant could a wallet class defend?", "A withdrawal must leave the balance at or above zero. If several requests can write at once, the database also needs to protect that rule."]],
    [["Create a separate job list on each instance.", "class Worker:\n    def __init__(self):\n        ___.jobs = []", ["self"], "Set the attribute on the instance being initialized."],
     ["Make from_cents an alternate constructor that receives the class.", "class Money:\n    def __init__(self, cents):\n        self.cents = cents\n\n    @___\n    def from_cents(cls, cents):\n        return cls(cents)", ["classmethod"], "Python should pass cls implicitly."]],
  ],
  ["Errors & resource safety", "Handle failures and release resources reliably.",
    [
      ["Which block runs when an exception leaves try?", ["finally", "else", "An except block for an unrelated type"], "finally executes as control leaves the try statement, so it suits cleanup."],
      ["What does raise NewError() from exc add?", ["An explicit link to the original exception", "An automatic retry", "A rollback in any database"], "The traceback preserves the original cause."]
    ],
    [["Who closes a file opened with with open(...) as f?", "The file's context manager closes it when the block exits, including when the block raises."],
     ["Where should you translate an internal exception into an HTTP response?", "At the application boundary, where the internal error can be mapped to a stable status and safe public message."]],
    [["Ensure the file closes when the indented block exits.", "___ open('events.log', encoding='utf-8') as stream:\n    first_line = stream.readline()", ["with"], "Use the context manager syntax."],
     ["Catch a timeout and preserve the original cause.", "try:\n    fetch_balance()\nexcept TimeoutError as exc:\n    raise RuntimeError('Gateway timeout') ___ exc", ["from"], "Chain the new exception explicitly."]],
  ],
  ["Modules & environments", "Trace imports and diagnose interpreter mismatches.",
    [
      ["VS Code changed interpreters and Pylance cannot find Django. What do you check first?", ["Whether Django is installed in the selected interpreter", "Whether port 8000 is free", "Whether migrations are applied"], "Installed packages belong to an environment. The editor and terminal can use different interpreters."],
      ["What normally happens on the second import of a module in the same interpreter?", ["Python returns the cached module", "Python always reruns its top-level code", "Python creates a virtual environment"], "The module is usually already in sys.modules."]
    ],
    [["Why use python -m pip?", "It runs pip with the specific Python interpreter invoked by the command."],
     ["What can cause a circular import failure?", "Two modules depend on each other while one is still initializing. Moving shared logic to a separate module can break the cycle."]],
    [["Check the Django installation with the same Python used to run manage.py.", "python ___ pip show django", ["-m"], "Run pip as a module."],
     ["Import HttpResponse so Pylance can resolve the name.", "from ___ import HttpResponse", ["django.http"], "The response class lives in Django's HTTP module."]],
  ],
  ["Typing & validation", "Use types to describe contracts and validate external data.",
    [
      ["What happens by default if JSON passes a string where a function expects int?", ["The annotation alone does not reject it", "Python automatically parses it as an int", "Python automatically replies with HTTP 400"], "Annotations help static analysis. The HTTP boundary must validate or parse external input."],
      ["Which tool describes an interface by the methods an object provides?", ["Protocol", "A mutable default", "A SQL index"], "Protocols support structural typing without requiring a class to inherit from the protocol."]
    ],
    [["What can a frozen dataclass still contain?", "A mutable object such as a list. Freezing field assignment does not freeze the contents of the list."],
     ["How do shape validation and business rules differ?", "Shape validation checks that amount is an integer. A business rule can require that amount be positive and within the wallet's available balance."]],
    [["Annotate a return value that is either str or None using the union operator.", "def find_name(user_id: int) -> ___:\n    return None", ["str | None", "None | str"], "Use a union of two possible types."],
     ["Create a fresh list of tags for every dataclass instance.", "from dataclasses import dataclass, field\n\n@dataclass\nclass Ticket:\n    tags: list[str] = field(___=list)", ["default_factory"], "Pass the list constructor to the option that calls it for each instance."]],
  ],
  ["Testing & debugging", "Use focused checks to find failures and protect behavior.",
    [
      ["Which test best checks that a database unique constraint really works?", ["An integration test against the database", "A unit test that mocks the database write", "A test that checks the field name"], "The real database must enforce the constraint."],
      ["Where do you usually start when reading a traceback?", ["At the exception type and message near the bottom", "At the first import in the project", "At the newest migration file"], "Identify the error first, then follow the frames to understand what led to it."]
    ],
    [["How can you test an upstream timeout without waiting?", "Inject a fake client that raises the timeout immediately and assert the outcome your caller promises."],
     ["How can you make tests involving time deterministic?", "Inject a controllable clock or freeze time in the test. Assert behavior at the exact time boundaries."]],
    [["Check the externally visible result of adding two values.", "def test_addition():\n    ___ 2 + 3 == 5", ["assert"], "Use Python's assertion keyword."],
     ["With pytest imported, check that parsing this value raises the right exception.", "with pytest.raises(___):\n    int('invalid')", ["ValueError"], "The argument has the right type for int(), but its contents cannot be parsed."]],
  ],
  ["HTTP, APIs & Django", "Trace a request from its URL through the view and back.",
    [
      ["What does idempotent mean for an HTTP method?", ["Repeating the same request has the same intended effect", "Every response has the same status code", "The server never writes to storage"], "A repeated DELETE may return a different status after the first one removes the resource."],
      ["A request has a valid session. What should the view check before returning a wallet?", ["Whether this user can access that wallet", "Whether the user has a browser", "Whether the wallet ID is a string"], "Authentication identifies the caller. Authorization decides which objects they can access."]
    ],
    [["Trace a Django request in one sentence.", "The application receives the request, middleware wraps processing, URL routing chooses a view, and Django sends the resulting response back through middleware."],
     ["What does 'That port is already in use' mean?", "Another process is listening on the address and port. Choose a free port, such as 8001, for the development server."]],
    [["Return an HTTP response from the view.", "from django.http import HttpResponse\n\ndef home(request):\n    return ___('Hello world')", ["HttpResponse"], "Use the imported response class."],
     ["Start Django's development server on port 8001.", "python manage.py ___", ["runserver 8001"], "Pass the desired port after the management command."]],
  ],
  ["Databases & transactions", "Use database rules to keep data correct under concurrent writes.",
    [
      ["Two requests both check that a payment reference is absent. What guarantees they cannot both insert it?", ["A database uniqueness constraint", "Checking the reference twice in each request", "Adding a non-unique index"], "The database enforces uniqueness during concurrent writes. The application can handle the resulting conflict."],
      ["What tradeoff usually comes with adding an index?", ["Faster matching reads at a cost in storage and write work", "Faster writes because fewer index entries change", "Every query uses the index"], "The planner chooses whether the index helps. Writes must maintain it."]
    ],
    [["What does atomicity mean for a wallet transfer?", "The debit and credit commit together or both roll back."],
     ["Why keep database transactions short?", "Locks may be held until the transaction ends. Shorter transactions reduce contention and let other work proceed sooner."]],
    [["Join wallets to their owning users using the foreign key.", "SELECT wallets.id, users.name\nFROM wallets JOIN users ON ___;", ["wallets.user_id = users.id", "users.id = wallets.user_id"], "Match the wallet's user ID to the user's primary key."],
     ["Protect the payment reference with a database constraint.", "CREATE TABLE payments (\n    id INTEGER PRIMARY KEY,\n    reference TEXT NOT NULL ___\n);", ["UNIQUE"], "Require every reference to appear at most once."]],
  ],
  ["ORMs & migrations", "Find extra queries and plan schema changes.",
    [
      ["A list of 50 wallets makes one query per owner in a loop. What is the likely problem?", ["N+1 queries", "A port conflict", "A failed migration rollback"], "There is one query for the list and up to 50 additional queries for owners."],
      ["What should you check before applying a migration to a large table?", ["Whether it may lock or rewrite the table", "Whether the migration has an even number", "Whether every view is asynchronous"], "A schema change can hold locks or rewrite data, affecting production traffic."]
    ],
    [["When do you use select_related versus prefetch_related?", "Use select_related to join single related objects such as a foreign key. Use prefetch_related for collections such as reverse or many-to-many relations."],
     ["What is one way to introduce a required column while versions overlap?", "Add a nullable column, deploy compatible code, backfill old rows, then enforce the constraint after checking compatibility."]],
    [["Fetch wallets and their foreign-key owners in one joined query.", "wallets = Wallet.objects.___('owner')", ["select_related"], "Each wallet has one owner."],
     ["Generate migration files from Django model changes.", "python manage.py ___", ["makemigrations"], "Choose the command that writes migration files."]],
  ],
  ["Concurrency & async", "Match the execution model to the workload.",
    [
      ["What happens if an async handler calls blocking I/O directly on the event loop?", ["Other tasks on that loop wait while the call blocks", "Python moves the I/O to another process automatically", "The call immediately becomes awaitable"], "Cooperative tasks need the running task to yield control."],
      ["Which model can use multiple cores for CPU heavy Python work in a typical GIL enabled CPython build?", ["Multiple processes", "Multiple coroutines on one loop", "Awaiting a synchronous function"], "Processes have separate interpreters. Runtime and native library behavior can affect other approaches."]
    ],
    [["What is the difference between concurrency and parallelism?", "Concurrent tasks overlap in time. Parallel tasks execute simultaneously."],
     ["Why bound the number of concurrent tasks?", "Each task can consume memory, connections, or upstream capacity. A limit helps prevent overload and gives backpressure."]],
    [["Wait for the async client to produce the result.", "async def load_balance(client):\n    return ___ client.fetch_balance()", ["await"], "Suspend the coroutine while it waits."],
     ["Create a semaphore that permits up to five operations at once.", "import asyncio\n\nlimit = asyncio.___(5)", ["Semaphore"], "Use it with async with limit around the operation."]],
  ],
  ["Backend security", "Protect data at trust boundaries.",
    [
      ["What check prevents one signed-in user from viewing another user's wallet?", ["Authorize access to the specific wallet", "Confirm the request has a session cookie", "Return the wallet ID as a string"], "A valid session identifies the caller. The server still needs a rule that relates the caller to the object."],
      ["What belongs in a user table for password verification?", ["A password hash produced by the framework's password hasher", "The original password", "An unkeyed fast general-purpose hash alone"], "A password hasher is designed to make guesses costly. Use the framework's built-in verification flow."]
    ],
    [["How does a parameterized SQL query protect input?", "The query template and parameter values are passed separately. The database treats a bound value as data."],
     ["What should logs omit from incoming requests?", "Passwords, session cookies, access tokens, and personal data unnecessary for diagnosis."]],
    [["Bind email as a single SQLite query parameter.", "cursor.execute('SELECT id FROM users WHERE email = ?', ___)", ["(email,)", "[email]"], "The second argument supplies one bound value. A one-item tuple needs its comma."],
     ["Scope the wallet lookup by its owner as well as its ID.", "wallet = get_object_or_404(Wallet, pk=wallet_id, ___)", ["owner=request.user", "owner_id=request.user.id", "owner_id=request.user.pk"], "Filter on the authenticated user who owns the wallet."]],
  ],
  ["Caching, queues & design", "Plan for stale data, duplicate delivery, and slow dependencies.",
    [
      ["A queue can deliver the same payment job twice. What should the consumer do?", ["Use a stable job or payment key to deduplicate the effect", "Generate a new payment reference on each attempt", "Assume deliveries with a delay are always new jobs"], "An idempotent consumer can see a repeated delivery without applying the effect twice."],
      ["Why add jitter to retry delays?", ["To spread retries across time", "To guarantee the upstream service is healthy", "To extend cache expiration"], "Random variation reduces the chance that many callers retry at the same instant."]
    ],
    [["What is cache aside?", "Read the cache first. On a miss, load from the source and populate the cache. Decide how to handle staleness and invalidation."],
     ["What is a cache stampede?", "Many requests miss or expire the same hot key and hit the backing store together. Coordination or staggered expiry can reduce the burst."]],
    [["Include the tenant ID in the cache key.", "key = f'wallet:{___}:{wallet_id}'", ["tenant_id"], "Different tenants may use the same wallet ID."],
     ["Bound how long the client waits by passing the timeout option.", "response = requests.get(url, ___=2)", ["timeout"], "Use the client's timeout keyword. This is a Requests timeout setting."]],
  ],
  ["Interview practice", "Work through edge cases and explain tradeoffs aloud.",
    [
      ["What should you clarify before choosing an algorithm?", ["Input constraints and the expected output", "The names of all helper functions", "Whether you can skip edge cases"], "Constraints determine which algorithms are correct and fast enough."],
      ["What makes a project answer specific?", ["A concrete decision, the constraints behind it, and your contribution", "A list of frameworks with no explanation", "A claim that the design is optimal in every case"], "A concrete example shows how you made a tradeoff and what you owned."]
    ],
    [["What should you say before coding a solution?", "Restate the problem, confirm assumptions, trace a small example, then explain the approach and its time and space costs."],
     ["How would you begin investigating rising endpoint latency?", "Identify the affected endpoint and percentile, compare before and after measurements, and split time across database, network, and application work."]],
    [["Return True if an item has already appeared in the input.", "def has_duplicates(values):\n    seen = set()\n    for value in values:\n        if ___:\n            return True\n        seen.add(value)\n    return False", ["value in seen"], "Check membership in the set before adding the value."],
     ["Build an ordering key that breaks timestamp ties with a unique ID.", "orders.sort(key=lambda order: ___)", ["(order.created_at, order.id)"], "Return a two-element tuple with the timestamp first."]],
  ],
  ["Monday: idempotency, GIL & OCI", "Wallet safety, Celery, Temporal, CNPG and the AWS to OCI migration.", [["A client times out on POST /transfer and retries. How do you avoid charging twice?", ["Idempotency-Key with a UNIQUE constraint and a stored response", "Tell the client not to retry", "Use float instead of Decimal"], "The same key returns the stored result instead of running the transfer again. The UNIQUE constraint makes concurrent duplicates race-safe."], ["Does the GIL make balance += 1 thread-safe?", ["No, it is read, add, write and threads can interleave", "Yes, only one thread runs at a time", "Yes, but only in Python 3.13"], "The GIL protects interpreter internals, not your logic. Money needs database locks such as select_for_update."], ["Why call task.delay() inside transaction.on_commit?", ["The worker may run before the commit and not find the row", "It makes the task faster", "Celery requires it"], "Enqueue after commit so the worker sees committed data. Celery is at-least-once, so tasks must also be idempotent."], ["Which work is best for threads in CPython?", ["I/O-bound work such as network calls", "CPU-bound pure-Python loops", "Nothing, threads never run in parallel"], "The GIL is released while waiting on I/O. For CPU-bound work use multiprocessing."], ["Celery delivery is at-least-once. What must a task be?", ["Idempotent", "Synchronous", "Stateless in the database"], "A worker can die after doing the work but before acknowledging, so the task runs again."], ["What must Temporal workflow code be, and why?", ["Deterministic, because it is replayed from event history", "Fast, because it runs in the web process", "Stateless, because workers keep no data"], "Replay re-executes the code and must reach the same decisions. Put network calls, time and randomness in activities."], ["Where should a call to a payment provider live in Temporal?", ["In an activity", "In the workflow function", "In a signal handler"], "Activities hold side effects and are retried. They must be idempotent."], ["What is the difference between Lock and RLock?", ["RLock can be re-acquired by the owning thread, Lock cannot", "RLock works across processes", "Lock is faster because it ignores threads"], "A normal Lock called twice by the same thread deadlocks. RLock counts acquisitions by its owner."], ["What does the CloudNativePG -rw service point to?", ["The current primary", "Any replica", "The backup bucket"], "After a failover the operator repoints -rw to the new primary, so apps keep one stable address."], ["Which setup gives zero data loss (RPO 0) on failover?", ["Synchronous replication", "Asynchronous replication", "Nightly backups"], "Synchronous replication waits for a replica to confirm commits, at the cost of write latency."], ["Datadog and Sentry: which one answers 'what exception, in which line?'", ["Sentry", "Datadog metrics", "Neither"], "Sentry captures exceptions with stack traces. Datadog shows where and how bad: latency, error rate, traces."], ["Why make the ledger read-only in Django admin?", ["Admin edits bypass business rules and audit history", "Admin cannot show decimals", "Ledgers are too large to display"], "A ledger is append-only. Corrections are new compensating entries."], ["You lock wallet rows for A to B and B to A at the same time. How do you avoid deadlock?", ["Lock rows in a consistent order, for example sorted by id", "Lock only the sender", "Use float balances"], "A consistent order means no cycle of waiting."], ["A provider call timed out. Did the money move?", ["Unknown. Mark it pending and reconcile with the provider", "No, treat it as failed and refund", "Yes, treat it as success"], "A timeout is an unknown outcome. Keep the same idempotency key and query the provider."], ["First step of an AWS to OCI migration?", ["Assess and inventory workloads and dependencies", "Switch DNS to Oracle", "Delete the AWS account"], "Assess first, choose a strategy per workload, map services, build the landing zone, replicate data, cut over gradually with rollback."], ["Which approach moves a live Postgres database with the least downtime?", ["Continuous (logical) replication, then a short cutover", "Stop everything and copy files for days", "Dump once and hope no writes happen"], "Replicate until lag is zero, verify balances and ledger totals, then switch the connection string."]], [["How do you avoid deadlocks in transfers A to B and B to A at the same time?", "Lock both wallet rows in a consistent order, for example sorted by id, with select_for_update."], ["Celery vs Temporal?", "Celery is a queue for simple background jobs. Temporal is durable execution: deterministic workflows, idempotent activities, replay from history, timers and sagas."], ["Name the first steps of an AWS to OCI migration.", "Assess and inventory, choose a strategy per workload, map services, build the landing zone with Terraform, replicate data, cut over gradually with a rollback plan."], ["What does the CPython GIL mean for backend concurrency?", "It limits simultaneous execution of Python bytecode within one interpreter process; it does not replace locks, transactions, or idempotency."], ["When choose threads, processes, or asyncio?", "Threads suit blocking I/O, processes suit CPU parallelism, and asyncio suits high-concurrency I/O when dependencies are async-compatible."], ["What delivery semantics should Celery task handlers expect?", "Assume at-least-once execution when configured for reliable delivery: tasks may repeat, so business effects must be idempotent."], ["Why enqueue Celery work with transaction.on_commit?", "It publishes only after the database transaction commits, preventing work for rolled-back rows and workers racing uncommitted state."], ["How should Celery retries handle uncertain payment outcomes?", "Keep a stable idempotency key across retries and query or reconcile the provider when a timeout leaves the outcome uncertain."], ["How does Temporal recover workflow progress?", "It persists event history and replays deterministic workflow code to reconstruct state after worker interruption."], ["What belongs in a Temporal activity?", "Side effects and nondeterministic I/O, such as provider calls, database access, or reading external state."], ["Why are Temporal activities idempotent?", "Activities can retry after uncertain completion; idempotency prevents duplicate charges or other repeated effects."], ["What is a saga?", "A multi-step operation with recorded progress and compensating actions for completed steps when later work fails."], ["What does RLock reentrancy permit?", "The owning thread can acquire the same lock repeatedly; each acquisition still requires a matching release."], ["What is a reentrancy attack?", "An external callback re-enters an operation before state is safely finalized, potentially repeating a sensitive action."], ["What does CloudNativePG do?", "It is a Kubernetes operator for managing PostgreSQL clusters and lifecycle tasks such as failover and backups."], ["How can Datadog help debug a slow endpoint?", "Correlated metrics, distributed traces, and structured logs reveal impact and help locate slow dependencies."], ["How should Sentry be configured for a wallet service?", "Capture actionable exceptions with sanitized context; scrub credentials, payment data, and unnecessary personal information."], ["What safeguards belong around Django admin financial actions?", "Restrict permissions, audit actor and reason, validate through domain logic, and create balanced ledger entries."], ["What makes an API idempotency key effective?", "Durable uniqueness scoped to the client and operation, payload consistency checks, and replay of the stored result."], ["Why use select_for_update?", "It locks selected rows inside a transaction to serialize concurrent read-modify-write operations."], ["How do you reduce deadlocks?", "Use consistent lock ordering, short transactions, narrow locks, and bounded retries for safely repeatable transactions."], ["Why use Decimal for money?", "It supports base-10 arithmetic with explicit precision and rounding, avoiding binary float representation errors."], ["What is double-entry ledger accounting?", "Every journal transaction has balanced debit and credit postings, creating an auditable record of value movement."], ["What problem does the outbox pattern solve?", "It atomically records business state and an event in one database transaction, then publishes the event asynchronously."], ["How should a webhook consumer handle redelivery?", "Verify signatures, deduplicate by provider event ID, validate state transitions, and tolerate out-of-order arrival."], ["What is the core migration risk moving AWS workloads to OCI?", "Hidden dependencies and data inconsistency; rehearse cutover, validate balances and ledger totals, and prepare recovery."], ["Why does a database lock not replace idempotency?", "Locks serialize concurrent work but cannot resolve client retries after an uncertain commit or remote side effect."], ["Why reconcile wallet balances against the ledger?", "It detects drift between derived or cached balances and immutable postings, supporting correction and auditability."]], [["Lock the wallet row so concurrent transfers wait.", "Wallet.objects.___().get(pk=wallet_id)", ["select_for_update"], "Pessimistic row lock. It must run inside transaction.atomic()."], ["Run the side effect only after the transaction commits.", "transaction.___(lambda: notify.delay(tx.id))", ["on_commit"], "Django hook that runs after a successful commit."], ["Update the balance atomically in SQL, with no read-modify-write race.", "Wallet.objects.filter(pk=pk).update(balance=___(\"balance\") + amount)", ["F"], "F expressions make the database do the arithmetic."], ["Add a transaction-safe enqueue after a successful commit in Django.", "transaction.___(lambda: process_order.delay(order.pk))", ["on_commit"], "Use the transaction callback that runs only after commit."], ["Lock a wallet row for update inside a Django transaction.", "wallet = Wallet.objects.___(pk=wallet_id).get()", ["select_for_update"], "This queryset method requests a row lock."], ["Create a precise monetary amount from text.", "amount = Decimal(___)", ["\"12.34\"", "'12.34'"], "Construct Decimal from a string, not a float."], ["Use a reentrant thread lock for nested acquisition by the same thread.", "lock = threading.___()", ["RLock"], "The lock type permits recursive acquisition."], ["Use an async sleep that yields control to the event loop.", "await asyncio.___(1)", ["sleep"], "Use asyncio's coroutine sleep."], ["Declare a Temporal workflow entrypoint decorator.", "@workflow.___", ["run"], "This decorator marks the workflow method."], ["Declare a Temporal activity function decorator.", "@activity.___", ["defn"], "This decorator marks an activity definition."], ["Pass a stable idempotency key to a provider capture call.", "provider.capture(amount, idempotency_key=___)", ["key"], "Reuse the same key when retrying the same business operation."], ["Commit both business state and an outbox event atomically.", "with transaction.___():", ["atomic"], "Django's transaction context manager is atomic."], ["Schedule a Celery retry from a bound task after a transient failure.", "raise self.___(exc=exc, countdown=5)", ["retry"], "Bound task instances expose the retry method."]]],
  ["Predict & fix: interview traps", "Predict the output, find the bug, apply the fix.", [["What does bool(\"False\") return?", ["True", "False", "It raises ValueError"], "Any non-empty string is truthy. Python does not parse the text."], ["check_balance(0) says 'Balance is missing' because of `if not balance`. What is the fix?", ["if balance is None", "if balance == False", "if len(balance) == 0"], "not balance is also True for 0. Use is None when 0 is a valid value."], ["What does Decimal(0.1) store?", ["The exact binary float value, 0.1000000000000000055...", "Exactly 0.1", "Zero"], "Build money from strings: Decimal(\"0.1\")."], ["What does def f(x, h=[]) do wrong?", ["The list is created once and shared by all calls", "It raises SyntaxError", "It copies the list every call"], "Use h=None and create the list inside the function."], ["[lambda: i for i in range(3)] then calling each. What prints?", ["[2, 2, 2]", "[0, 1, 2]", "[1, 2, 3]"], "Closures look up i when called, after the loop ended. Bind with lambda i=i: i."], ["Two identical requests run `if key exists: return` then `do_transfer()`. What goes wrong?", ["Both pass the check, so the user is charged twice", "Nothing, the check is atomic", "The database deadlocks"], "Check-then-act is a race. Claim the key with a UNIQUE insert in the same transaction."], ["Same Idempotency-Key, different amount. What should the server do?", ["Reject with 409 or 422", "Replay the stored response", "Process the new amount"], "Compare a hash of the request with the stored one. Reuse with a different payload is a bug or an attack."], ["A Celery task fires inside an atomic block and sometimes fails with DoesNotExist. Why?", ["The worker ran before the commit", "Redis lost the message", "The ORM cache is stale"], "Use transaction.on_commit to enqueue after the commit."]], [["Falsy values in Python?", "0, 0.0, Decimal(\"0\"), \"\", [], {}, set(), None and False. Everything else is truthy."], ["When use `is None` instead of `not x`?", "When 0, an empty string or an empty list are valid values. `not x` cannot tell them from None."], ["Why is Decimal(0.1) wrong?", "It copies the float's binary error. Create it from a string: Decimal(\"0.1\")."], ["Why can threads lose updates despite the GIL?", "`x += 1` is load, add, store. A thread switch between them loses an update. The GIL does not make multi-step logic atomic."], ["How do you make a wallet credit safe under retries?", "Stable operation id, UNIQUE ledger row, F() or row lock for the balance, side effects in a separate task."], ["What is the outbox pattern in one sentence?", "Write the event to an outbox table in the same transaction as the data, and publish it from there, so a crash cannot lose the event."]], [["Reject only a missing balance. Zero is valid.", "if balance ___ None:\n    raise ValueError(\"missing\")", ["is"], "Compare identity with the None singleton."], ["Build an exact amount.", "amount = Decimal(___)", ["\"0.1\"", "'0.1'"], "Use a string, not a float."], ["Fix the shared default list.", "def add_tx(tx, history=___):\n    if history is None:\n        history = []", ["None"], "Create the list inside the function."], ["Allow the same thread to lock twice.", "lock = threading.___()", ["RLock"], "The reentrant lock."], ["Enqueue the task after the commit.", "transaction.___(lambda: send_receipt.delay(order.pk))", ["on_commit"], "Runs only if the transaction commits."], ["Lock wallets in a fixed order to avoid deadlock.", "ids = ___([src_id, dst_id])", ["sorted"], "Same order on every request means no cycles."]]],
  ["Hard scenarios (agy) + concepts", "One-page concepts, then realistic production scenarios.", [["A Django wallet service runs under Gunicorn with 1 worker and 8 threads. During peak traffic, a view that executes heavy pure-Python fraud scoring rules hits high p99 latency while CPU sits at 100% of one core. Switching to 4 worker processes with 2 threads each cuts latency sharply. Why?", ["CPython's GIL allows only one thread per process to execute Python bytecode at a time, so multiple processes are needed to utilize multiple CPU cores.", "Django's ORM holds a process-wide mutex during queryset evaluation, which serializes all threads inside a single Gunicorn worker.", "Linux schedules all threads of a Python process onto a single CPU core unless multiprocessing sets CPU affinity explicitly."], "Because CPython's GIL serializes pure-Python bytecode execution within a single process, threads cannot scale CPU-bound work across cores. Separate worker processes each get their own interpreter and GIL, enabling true multi-core parallelism."], ["A fintech team migrates an endpoint to a Django ASGI `async def` view to handle more concurrent wallet balance requests, but calls `requests.post()` inside the view to reach an external KYC provider. Under load, even unrelated health-check endpoints stall. What is the root cause?", ["Synchronous network I/O blocks the single ASGI event loop thread, preventing any other coroutines in that worker from making progress until the HTTP call finishes.", "The `requests` library acquires the GIL for the entire duration of a TCP socket wait, blocking all Python processes on the host.", "Django ASGI automatically spawns a new OS thread per `requests.post()` call, exhausting the database connection pool."], "An asyncio event loop relies on cooperative multitasking where coroutines yield control at `await` points. Calling a blocking synchronous library like `requests` inside a coroutine freezes the event loop thread until the call returns; use an async client like `httpx.AsyncClient` or offload via `sync_to_async`."], ["Inside a `with transaction.atomic():` block, a Django service creates a `Payout` row and immediately calls `dispatch_payout.delay(payout.id)`. Occasionally, the Celery worker fails with `Payout.DoesNotExist` or pays out a transaction that was later rolled back. How do you fix this?", ["Enqueue the task inside `transaction.on_commit(lambda: dispatch_payout.delay(payout.id))` so it is only published after the database transaction commits.", "Set `acks_late=True` on the Celery task so the broker hides the message until Django releases its database connection.", "Call `payout.refresh_from_db()` before `dispatch_payout.delay(payout.id)` to flush the row to PostgreSQL immediately."], "Uncommitted writes are invisible to other database connections under PostgreSQL's Read Committed isolation, and the transaction may still roll back after `.delay()` publishes to the broker. Registering the enqueue in `transaction.on_commit()` guarantees the worker only runs after a successful commit."], ["A Celery worker processing wallet bank payouts is killed with `SIGKILL` (OOM) midway through a task. You configure `acks_late=True`, `task_reject_on_worker_lost=True`, and `worker_prefetch_multiplier=1`. What new failure mode must your task design now handle?", ["At-least-once duplicate execution if the worker crashes after calling the bank API but before acknowledging the message, requiring idempotent task logic.", "Silent message loss whenever a worker restarts gracefully, because `acks_late=True` drops unacknowledged tasks on shutdown.", "Permanent deadlocking of the broker queue because unacknowledged tasks are never redelivered after `SIGKILL`."], "Late acknowledgment guarantees at-least-once delivery rather than exactly-once execution. If the worker dies after performing an external side effect and before sending the ack, the task will be redelivered and must be idempotent (for example, via an idempotency key and state check)."], ["A Celery task running nightly wallet ledger reconciliation takes 45 minutes on a Redis broker with the default 1-hour `visibility_timeout`. After growth pushes runtime to 70 minutes, the reconciliation starts running twice concurrently and double-posting adjustment alerts. Why?", ["Redis redelivered the unacknowledged task to another worker once `visibility_timeout` elapsed, even though the first worker was still actively executing it.", "Celery automatically triggers `autoretry_for` whenever a task exceeds 60 minutes without writing to the result backend.", "Redis evicted the task key due to `maxmemory-policy`, causing Celery Beat to immediately reschedule the task."], "With Redis or SQS brokers, an unacknowledged task becomes visible to other workers again after `visibility_timeout` expires. Long-running work should either be chunked into shorter idempotent tasks, moved to a durable workflow engine like Temporal with activity heartbeats, or given an appropriate timeout."], ["A Temporal workflow for international payouts calls `datetime.now(timezone.utc)` and `uuid.uuid4()` directly inside `@workflow.run` to generate an expiry timestamp and an idempotency key. After a worker deployment restarts in-flight workflows, executions fail with a nondeterminism error. Why?", ["Temporal recovers workflow state by replaying its event history, so calling non-deterministic wall-clock or random functions produces different values on replay than originally recorded.", "Temporal sandboxes disallow importing Python's standard library `datetime` and `uuid` modules inside worker processes.", "Temporal activities cannot accept `datetime` or `UUID` objects unless they are generated on the Temporal Server itself."], "Workflow code must be strictly deterministic because Temporal reconstructs in-memory state by replaying historical events on any worker. Use `workflow.now()` and `workflow.uuid4()` (or run non-deterministic logic inside an activity) so values are recorded in history and reproduced identically on replay."], ["You model a 3-step payout Saga in Temporal: (1) reserve wallet funds, (2) lock FX rate, (3) submit transfer to an external bank rail. Step 3 times out with a network error and unknown outcome. What is the safest way to handle compensation?", ["Retry or query the bank rail using a deterministic idempotency key to confirm whether the transfer succeeded or failed before deciding whether to run compensating activities in reverse order.", "Immediately run the wallet release compensation inside the `except TimeoutError` handler so the user's funds are unlocked with minimal delay.", "Terminate the workflow and start a new workflow instance with a fresh idempotency key so the bank rail processes a clean request."], "A network timeout leaves the remote bank transfer in an ambiguous state; blindly releasing the wallet hold risks double-spending if the bank actually settled the payout. Sagas must resolve ambiguous external steps via idempotent retries or status reconciliation before executing LIFO compensations."], ["During a Temporal workflow, Activity A (debit wallet) completes and its result is persisted by Temporal Server. Immediately afterward, the worker pod crashes before Activity B (send webhook) begins. What happens when a healthy worker picks up the workflow task?", ["The new worker replays the workflow code using recorded history, receives Activity A's stored result without re-running Activity A, and then schedules Activity B.", "Temporal re-executes both Activity A and Activity B from scratch because the original worker's local memory was lost.", "The workflow enters a failed state and requires an operator to manually reset it to the event preceding Activity B."], "Temporal's durable execution persists every completed activity result in the workflow's event history. On worker failover, replay short-circuits completed activities with their recorded outputs and resumes execution seamlessly at the next unexecuted command."], ["A Python service protects an in-memory exchange-rate cache with `threading.Lock()`. Method `get_rate()` acquires the lock and, on a cache miss, calls `refresh_rates()`, which also acquires the same lock. What happens on the first cache miss, and what is the proper fix?", ["The thread deadlocks against itself because `threading.Lock` is non-reentrant; replace it with `threading.RLock` or factor out an unlocked internal helper.", "Python raises `RuntimeError: lock already acquired`, which should be caught and ignored inside `refresh_rates()`.", "The second `acquire()` immediately succeeds for the owning thread, but releases the lock prematurely when `refresh_rates()` exits."], "A standard `threading.Lock` has no concept of an owning thread, so re-acquiring it on the same thread blocks forever. `threading.RLock` tracks the owner thread and recursion depth, requiring an equal number of `release()` calls before other threads can enter."], ["A wallet withdrawal endpoint checks `wallet.balance >= amount`, then calls a synchronous partner payout callback that triggers an inbound webhook hitting the same wallet before the initial view writes the debit to the database. How does this reentrancy flaw get exploited, and how do you eliminate it?", ["The nested or concurrent call reads the pre-debit balance and withdraws funds again; fix it using checks-effects-interactions by locking and committing the debit hold before any external call.", "The webhook hijacks the original HTTP socket to overwrite the request body; fix it by disabling HTTP keep-alive on the payout client.", "Django shares model instances across concurrent requests in memory; fix it by calling `deepcopy()` on the wallet object before checking the balance."], "Performing external calls before updating and committing ledger state creates a classic reentrancy window (similar to smart-contract reentrancy or TOCTOU races). Lock the wallet row, validate balance, record an immutable pending hold, commit, and only then invoke external systems."], ["Your wallet PostgreSQL database runs on Kubernetes using CloudNativePG (CNPG) with 1 primary and 2 replicas. You need zero committed-transaction loss (RPO=0) if the primary node dies unexpectedly. Which CNPG configuration achieves this?", ["Configure synchronous replication (e.g., `synchronous.method: any`, `number: 1` with `dataDurability: required`) so commits wait for WAL flush on at least one standby.", "Enable WAL archiving to object storage every 60 seconds so the new primary can replay archived WAL segments after failover.", "Point Django writes to the `-r` Kubernetes Service so CNPG distributes commits across all three PostgreSQL pods simultaneously."], "Asynchronous streaming replication and periodic WAL archiving both leave an RPO > 0 window if the primary dies before shipping recent WAL. Synchronous replication ensures a commit is not acknowledged to the client until at least one standby has durably written the WAL."], ["An engineer instruments a wallet transfer endpoint with Datadog DogStatsD using `statsd.increment('wallet.transfer', tags=[f'user_id:{user.id}', f'tx_id:{tx.id}'])`. Within a day, Datadog billing spikes and dashboards time out. Why?", ["Unbounded high-cardinality values like `user_id` and `tx_id` create a distinct custom metric time series per unique tag combination; keep metric tags low-cardinality and put IDs in APM span tags or logs.", "DogStatsD sends metrics synchronously over TCP, so adding two tags doubled the database transaction duration.", "Datadog drops any metric whose tag names contain underscores, triggering infinite client-side retries."], "Each unique combination of metric name and tag values creates a separate custom metric series in Datadog. High-cardinality identifiers (`user_id`, `tx_id`) belong on APM trace spans or structured logs correlated by `dd.trace_id`, while metrics should only use bounded tags like `currency` or `status`."], ["A Django wallet service integrates Sentry for exception monitoring. During a security audit, auditors find raw customer IBANs, JWT `Authorization` headers, and local variable dicts containing card PANs inside Sentry issue frames. What is the best defense-in-depth fix?", ["Set `send_default_pii=False`, implement a `before_send` hook (and `before_breadcrumb`) to strip/mask sensitive fields before transmission, and enable Sentry server-side PII scrubbing rules.", "Switch Sentry's `traces_sample_rate` to `0.0` because local frame variables are only captured during performance tracing.", "Catch all exceptions in Django middleware and log only `type(exc).__name__` instead of sending stack traces to Sentry."], "Disabling default PII prevents automatic attachment of headers/cookies/user data, while a `before_send` scrubber sanitizes request bodies, headers, and frame locals before bytes ever leave your VPC. Server-side scrubbing adds a second safety layer without sacrificing actionable stack traces."], ["Operations staff open the Django Admin changelist for a `LedgerPosting` table with 60 million rows, causing a 30-second timeout and high database CPU. Inspection shows a full `SELECT COUNT(*)` plus hundreds of per-row queries for `account` and `journal_entry`. How do you fix it?", ["Set `list_select_related`, replace foreign-key dropdowns with `raw_id_fields`/`autocomplete_fields`, set `show_full_result_count = False`, and override the paginator to avoid exact `COUNT(*)` scans.", "Add `list_per_page = 10` because Django Admin skips `SELECT COUNT(*)` whenever fewer than 20 rows are rendered per page.", "Cache the entire `LedgerPosting` queryset in Redis inside `ModelAdmin.get_queryset()` so admin pages read from memory."], "Django Admin runs `COUNT(*)` for pagination and full-result counts, and renders `<select>` widgets or related `__str__` lookups that trigger N+1 queries on large tables. Using `list_select_related`, `raw_id_fields`/`autocomplete_fields`, `show_full_result_count = False`, and a count-avoiding/estimated paginator keeps queries fast."], ["A mobile client retries `POST /v1/transfers` with the same `Idempotency-Key`, but due to a client bug the retry payload specifies `$500` instead of the original `$50`. How should the wallet backend respond?", ["Compare a stored SHA-256 hash of the canonical request parameters against the retry and return `409 Conflict` or `422 Unprocessable Entity` without executing a new transfer.", "Return the original `$50` response with `200 OK` so the client assumes its `$500` transfer succeeded.", "Update the existing transfer row to `$500` and return `200 OK` because the latest retry reflects the user's current intent."], "Reusing an idempotency key with different parameters indicates a serious client bug and could mislead the caller about how much money moved. Persisting a request fingerprint alongside the key lets the server reject mismatched retries explicitly with 409/422."], ["In PostgreSQL, a Django view executes `Transfer.objects.select_related('parent_transfer').select_for_update().get(id=tx_id)` where `parent_transfer` is a nullable `ForeignKey`. PostgreSQL raises `FeatureNotSupported: FOR UPDATE cannot be applied to the nullable side of an outer join`. What is the cleanest fix?", ["Pass `of=('self',)` to `select_for_update(of=('self',))` so PostgreSQL locks only the `Transfer` row and not the outer-joined `parent_transfer` table.", "Change `parent_transfer` to `prefetch_related` and remove `transaction.atomic()` so locks are applied lazily.", "Add `skip_locked=True` to `select_for_update()`, which tells PostgreSQL to skip locking null foreign-key rows."], "A nullable `ForeignKey` produces a `LEFT OUTER JOIN` when passed to `select_related()`, and PostgreSQL forbids applying `FOR UPDATE` to nullable outer-join targets. Using `select_for_update(of=('self',))` scopes the row lock strictly to the `Transfer` table."], ["Two concurrent requests transfer money in opposite directions: Request 1 transfers from Wallet 10 to Wallet 25, while Request 2 transfers from Wallet 25 to Wallet 10. Both lock the sender first and receiver second using `select_for_update()`, causing frequent PostgreSQL `40P01` deadlock errors. What is the best fix?", ["Acquire locks on both wallets in a single deterministic order (e.g., `Wallet.objects.select_for_update().filter(id__in=[from_id, to_id]).order_by('id')`) before modifying balances.", "Switch PostgreSQL transaction isolation from `READ COMMITTED` to `SERIALIZABLE` because `SERIALIZABLE` prevents deadlocks entirely.", "Add `nowait=True` to both `select_for_update()` calls so the database automatically resolves circular waits without failing either request."], "Deadlocks happen when transactions acquire the same locks in conflicting orders (A then B versus B then A). Enforcing a global canonical lock ordering (such as ascending primary key) breaks the circular-wait condition and eliminates deadlocks between transfers."], ["A junior developer calculates a 1.5% wallet fee in Python using `Decimal(0.015) * Decimal(amount_float)`. In production, ledger reconciliation flags sub-cent discrepancies. Why did this occur?", ["Passing a binary `float` to `Decimal()` preserves the float's exact binary approximation (e.g., `0.014999999999999999...`); construct `Decimal` from strings or integers and explicitly `.quantize()`.", "Python's `Decimal` type only supports 8 digits of precision by default, causing truncation on multiplication.", "PostgreSQL casts Django `DecimalField` values to IEEE-754 `double precision` during `SUM()` aggregations."], "Binary floats cannot represent most base-10 fractions accurately, and `Decimal(float_val)` faithfully converts that imprecise binary value. Always instantiate `Decimal` from strings (such as `Decimal('0.015')`) or integer minor units, and apply explicit rounding via `.quantize()`."], ["A settled P2P transfer in your double-entry wallet ledger was credited to the wrong internal clearing account due to a routing bug. How should you correct the ledger?", ["Append a new balanced reversal/adjustment journal entry whose debits and credits sum to zero, leaving the original posted entries immutable.", "Run an `UPDATE` inside `transaction.atomic()` to change `account_id` on the erroneous posting row so historical balances stay clean.", "Delete the original journal entry and re-run the transfer task with the corrected routing configuration."], "Financial double-entry ledgers must be strictly append-only and immutable to maintain a verifiable audit trail and prevent drift in reconciled statements. Errors are corrected by posting compensating reversal and re-booking entries that each balance to zero."], ["After committing a wallet top-up in PostgreSQL, your Django view calls `kafka_producer.send('wallet.credited', event)`. Occasionally, the database commit succeeds but the pod crashes before Kafka acknowledges the message, leaving downstream fraud and notification services permanently out of sync. How do you solve this dual-write problem?", ["Write an `OutboxEvent` row inside the same PostgreSQL `transaction.atomic()` block as the ledger update, then publish asynchronously via a relay worker (`SKIP LOCKED`) or Debezium CDC.", "Publish to Kafka before `transaction.atomic()` commits, because Kafka's replication factor guarantees the database transaction will not roll back.", "Enable Kafka `acks='all'` and `enable.idempotence=True`, which creates a distributed two-phase commit between PostgreSQL and Kafka."], "PostgreSQL and Kafka do not share an atomic transaction boundary, so writing to both directly can always split on failure. The transactional outbox pattern makes the domain write and event record atomic in Postgres, allowing a relay or CDC pipeline to deliver the event at-least-once."], ["Your Django endpoint receives payment settlement webhooks signed with HMAC-SHA256. An engineer verifies the signature by calling `json.dumps(request.data)` and comparing digests with `==`. What two vulnerabilities does this introduce?", ["Re-serializing parsed JSON can alter key order or whitespace (breaking valid signatures or bypassing validation), and `==` is vulnerable to timing side-channel attacks; hash raw `request.body` bytes and use `hmac.compare_digest()`.", "HMAC-SHA256 requires encrypting the payload with AES first, and `request.body` is always empty in Django REST Framework.", "Using `==` raises a `TypeError` on hex strings, and `json.dumps()` strips Unicode characters required by PCI-DSS."], "Webhook signatures are computed over the exact raw HTTP payload bytes, so verification must hash `request.body` directly before JSON parsing. Using `hmac.compare_digest()` prevents timing attacks, and validating a signed timestamp window prevents replay attacks."], ["While migrating a wallet backend from AWS to Oracle Cloud Infrastructure (OCI), you need to move Django's encrypted statement storage from AWS S3 to OCI Object Storage with minimal application code changes. Which architectural approach is accurate?", ["Use OCI Object Storage's S3 Compatibility API with Customer Secret Keys and the OCI regional endpoint, while replacing AWS-specific auth (IRSA/IAM roles) and KMS integrations with OCI Workload Identity/Vault.", "Keep AWS IAM Roles for Service Accounts (IRSA) unchanged because OCI OKE natively validates AWS STS tokens against OCI Object Storage.", "OCI Object Storage does not support S3-compatible protocols, so all `boto3` and `django-storages` code must be rewritten to raw HTTP pre-authenticated requests."], "OCI Object Storage exposes an S3-compatible endpoint that works with `boto3` and `django-storages` using OCI Customer Secret Keys. However, control-plane features like IAM/IRSA, KMS key policies, and S3-specific event notifications must be adapted to OCI equivalents (Dynamic Groups/Workload Identity, OCI Vault, OCI Events)."], ["You are migrating a 2 TB live fintech PostgreSQL database from AWS RDS to CloudNativePG on OCI OKE with under 2 minutes of write downtime. You set up PostgreSQL logical replication over a private VPN/FastConnect tunnel. What critical step must you perform during the cutover window before enabling writes on OCI?", ["Pause writes on RDS, wait for the replication slot LSN to drain completely, synchronize PostgreSQL sequences (`setval`) on OCI, and then cut over application traffic.", "Drop all primary keys on OCI during cutover because logical replication automatically rebuilds indexes and advances sequences on the last transaction.", "Switch Django reads and writes to both AWS RDS and OCI simultaneously for 24 hours using native PostgreSQL active-active logical replication without conflict resolution."], "Native PostgreSQL logical replication streams row changes for tables with replica identity, but it does not replicate sequence values or DDL changes. Failing to advance sequences on OCI before resuming writes causes immediate duplicate primary key violations on `SERIAL`/`IDENTITY` columns."], ["A wallet checkout endpoint acquires `Wallet.objects.select_for_update().get(id=wallet_id)` and then calls a card-acquirer HTTP API (p99 latency 4 seconds) before committing the transaction. During an acquirer slowdown, the entire wallet API goes down even for unrelated endpoints. Why?", ["Long-held row locks and open transactions exhaust PostgreSQL connection pools and block concurrent transactions on hot accounts; commit a pending reservation first, call the external API outside the transaction, then settle or release.", "PostgreSQL automatically upgrades `select_for_update()` to a table-wide `ACCESS EXCLUSIVE` lock whenever a transaction exceeds 1 second.", "Django closes the database connection after 2 seconds of network I/O, corrupting the uncommitted wallet balance."], "Never perform external network I/O while holding database row locks or an open transaction. Instead, use a two-phase state machine: reserve funds in a fast atomic transaction, perform the HTTP call outside any DB lock, and finalize or void the reservation in a second short transaction."]], [["How does the CPython GIL affect multi-threaded Django applications?", "Only one thread per process executes Python bytecode at a time, limiting CPU-bound parallelism. However, CPython releases the GIL during blocking I/O and many C-extension operations."], ["When should you choose asyncio, threading, or multiprocessing in Python?", "Use asyncio for massive concurrent non-blocking I/O, threading for moderate blocking I/O with sync libraries, and multiprocessing for CPU-bound work needing multiple cores."], ["Why must Celery tasks triggered inside Django views use `transaction.on_commit()`?", "Without `on_commit()`, the worker can start before the database commits—reading missing or stale rows—or execute a side effect for a transaction that later rolls back."], ["Which Celery settings enable at-least-once delivery when a worker crashes?", "Enable `acks_late=True`, `task_reject_on_worker_lost=True`, and `worker_prefetch_multiplier=1`, and ensure every task is idempotent in case it crashes after side effects."], ["How should you configure Celery retries for flaky external payment APIs?", "Use explicit `autoretry_for` on transient network/5xx errors only, set `max_retries`, enable `retry_backoff=True` with `retry_jitter=True`, and pass a stable idempotency key."], ["How does Temporal achieve durable workflow execution across worker restarts?", "Temporal Server persists every workflow command and activity outcome in an append-only event history; any worker can replay that history to reconstruct state and resume seamlessly."], ["What operations are forbidden directly inside a Temporal workflow function, and why?", "Non-deterministic operations—direct network/DB I/O, `datetime.now()`, `random`, or `uuid.uuid4()`—break history replay. Put I/O in activities and use deterministic `workflow.*` APIs."], ["How do you implement the Saga pattern in Temporal?", "Register each step's compensating activity before or right after the forward activity succeeds; on unrecoverable failure, execute registered compensations in reverse (LIFO) order."], ["Why must Temporal activities still be idempotent despite durable workflows?", "Activity timeouts or worker crashes before reporting completion trigger automatic retries, giving activities at-least-once semantics; idempotency keys prevent duplicate bank payouts or charges."], ["What is the difference between `threading.Lock` and `threading.RLock`?", "`Lock` deadlocks if the same thread acquires it twice before releasing. `RLock` tracks the owner thread and recursion count, allowing nested re-acquisition by the same thread."], ["How do you prevent reentrancy-style balance drains in a fintech wallet?", "Follow checks-effects-interactions: lock the wallet row, validate balance, record an immutable pending hold, commit, and only then invoke external callbacks or webhooks."], ["What Kubernetes Services does a CloudNativePG cluster automatically manage?", "CNPG creates `-rw` (current primary), `-ro` (read-only standbys), and `-r` (all instances) Services, automatically updating endpoints during failover so apps route cleanly."], ["How do you guarantee RPO=0 failover in CloudNativePG on Kubernetes?", "Configure PostgreSQL synchronous replication (`minSyncReplicas` / `synchronous` stanza) across failure domains so primary commits wait until at least one standby flushes WAL to disk."], ["Why must you avoid putting `user_id` or `tx_id` in Datadog metric tags?", "Each unique tag value creates a new custom metric time series, causing cardinality explosion and runaway costs. Put high-cardinality IDs in APM spans or structured logs."], ["How do you prevent PII leakage to Sentry in a Django fintech service?", "Set `send_default_pii=False`, scrub tokens, PANs, and IBANs in `before_send` and `before_breadcrumb` hooks, and enable Sentry server-side data scrubbing rules."], ["How do you keep Django Admin fast and safe on a 50M-row ledger table?", "Use `list_select_related`, `raw_id_fields`/`autocomplete_fields`, `show_full_result_count = False`, a count-avoiding paginator, and make posted ledger models read-only to preserve immutability."], ["What should a wallet server store alongside an `Idempotency-Key`?", "Scope it to the client/account and store the request parameter hash, processing lock/state, HTTP status code, and response body, rejecting mismatched payloads with 409/422."], ["What is the difference between `nowait=True` and `skip_locked=True` in `select_for_update()`?", "`nowait=True` immediately raises `DatabaseError` if a target row is locked. `skip_locked=True` silently omits locked rows, ideal for concurrent outbox or job-queue workers."], ["How do you prevent PostgreSQL deadlocks during concurrent bidirectional wallet transfers?", "Always acquire row locks in a consistent global canonical order—such as `Wallet.objects.select_for_update().filter(id__in=[a, b]).order_by('id')`—to eliminate circular waits."], ["Why should money never be represented with Python `float`?", "IEEE-754 binary floats cannot represent decimal fractions like `0.1` exactly, causing rounding drift. Use `Decimal` initialized from strings or integer minor units with explicit rounding."], ["What is the core invariant of a double-entry ledger, and how are mistakes fixed?", "Every journal entry's debits must equal its credits (net zero), and postings are strictly append-only. Mistakes are fixed by posting a new balanced reversal entry."], ["What problem does the transactional outbox pattern solve?", "It eliminates dual-write inconsistency between Postgres and a message broker by writing domain changes and outbox events in one DB transaction, then relaying asynchronously."], ["What are the four essentials of a secure, reliable webhook receiver?", "Verify HMAC over raw request bytes with `hmac.compare_digest()`, reject stale timestamps against replay attacks, return 2xx quickly while processing asynchronously, and deduplicate by event ID."], ["What are the OCI equivalents of AWS IAM/IRSA, VPC, S3, and KMS?", "OCI maps them to IAM Policies with Dynamic Groups/Workload Identity, Virtual Cloud Network (VCN), Object Storage (with S3-compatible API), and OCI Vault."], ["What common pitfall hits teams migrating AWS RDS Postgres to OCI via logical replication?", "Logical replication does not replicate DDL or sequence values. Freeze schema changes during migration and manually sync sequences (`setval`) before opening writes on OCI."]], [["Ensure the Celery payout task is only enqueued after the surrounding Django database transaction successfully commits.", "with transaction.atomic():\n    payout = Payout.objects.create(wallet=wallet, amount=amount)\n    transaction.___(lambda: dispatch_payout.delay(payout.id))", ["on_commit"], "Use the Django transaction hook that runs a callback strictly after a successful COMMIT."], ["Configure the Celery task for at-least-once delivery so the message is only acknowledged after execution finishes.", "@shared_task(bind=True, ___=True, autoretry_for=(TimeoutError,), retry_backoff=True)\ndef settle_transfer(self, transfer_id: str) -> None:\n    process_settlement(transfer_id)", ["acks_late"], "Celery task option that defers broker acknowledgment until after the task returns."], ["Prevent deadlocks during peer-to-peer wallet transfers by locking both wallet rows in deterministic primary-key order.", "with transaction.atomic():\n    wallets = list(\n        Wallet.objects.select_for_update()\n        .filter(id__in=[from_id, to_id])\n        .___(\"id\")\n    )", ["order_by"], "QuerySet method that enforces canonical sorting before acquiring row locks."], ["Claim a batch of unpublished outbox events concurrently across multiple relay workers without blocking on rows locked by other workers.", "with transaction.atomic():\n    events = list(\n        OutboxEvent.objects.select_for_update(___=True)\n        .filter(published_at__isnull=True)[:100]\n    )", ["skip_locked"], "Keyword argument to `select_for_update()` that emits PostgreSQL `FOR UPDATE SKIP LOCKED`."], ["Avoid PostgreSQL's outer-join locking error by scoping `select_for_update()` only to the `Transfer` table when `parent_transfer` is nullable.", "with transaction.atomic():\n    tx = (\n        Transfer.objects.select_related(\"parent_transfer\")\n        .select_for_update(___=(\"self\",))\n        .get(id=tx_id)\n    )", ["of"], "Keyword argument to `select_for_update()` that specifies which tables to lock."], ["Round a calculated Decimal fee to two decimal places using banker's rounding (`ROUND_HALF_EVEN`).", "from decimal import Decimal, ROUND_HALF_EVEN\n\nfee = (Decimal(\"100.05\") * Decimal(\"0.015\")).___(\n    Decimal(\"0.01\"), rounding=ROUND_HALF_EVEN\n)", ["quantize"], "`Decimal` method that rounds a value to a fixed exponent template."], ["Verify a webhook HMAC-SHA256 signature using constant-time comparison to prevent timing attacks.", "expected = hmac.new(secret, request.body, hashlib.sha256).hexdigest()\nif not hmac.___(expected, received_sig):\n    return HttpResponse(status=401)", ["compare_digest"], "Constant-time equality function in Python's `hmac` standard library module."], ["Use a reentrant lock so a thread holding the lock can safely acquire it again inside a nested helper method without deadlocking.", "import threading\n\nclass FxRateCache:\n    def __init__(self) -> None:\n        self._lock = threading.___()", ["RLock"], "Reentrant lock class in Python's `threading` module."], ["Obtain the current UTC timestamp deterministically inside a Temporal workflow so history replay never fails.", "@workflow.defn\nclass PayoutWorkflow:\n    @workflow.run\n    async def run(self, payout_id: str) -> str:\n        started_at = workflow.___()\n        return await workflow.execute_activity(\n            send_payout, payout_id, start_to_close_timeout=timedelta(seconds=30)\n        )", ["now"], "Deterministic clock helper on `temporalio.workflow`."], ["Safely call a synchronous Django ORM helper from inside an `async def` ASGI view without blocking the event loop.", "async def wallet_balance_view(request, wallet_id: str):\n    balance = await ___(get_wallet_balance)(wallet_id)\n    return JsonResponse({\"balance\": str(balance)})", ["sync_to_async"], "Function from `asgiref.sync` that runs blocking synchronous Python code in a worker threadpool."], ["Prevent Django Admin from running an extra full-table `SELECT COUNT(*)` when displaying filtered changelist results on a massive ledger table.", "@admin.register(LedgerPosting)\nclass LedgerPostingAdmin(admin.ModelAdmin):\n    list_select_related = (\"account\", \"journal_entry\")\n    ___ = False", ["show_full_result_count"], "`ModelAdmin` boolean attribute that disables the unfiltered total count query."], ["Register a Sentry SDK hook in Django settings to strip card PANs and auth tokens before events leave the server.", "sentry_sdk.init(\n    dsn=SENTRY_DSN,\n    send_default_pii=False,\n    ___=scrub_sensitive_fields,\n)", ["before_send"], "Sentry `init()` callback option invoked right before an error event is transmitted."]]],
];

const revisionNotes = [
  "01-python-execution-and-objects.md",
  "02-data-structures-and-complexity.md",
  "03-functions-scope-and-arguments.md",
  "04-classes-and-object-design.md",
  "05-errors-and-resource-safety.md",
  "06-modules-environments-and-tooling.md",
  "07-typing-and-data-modeling.md",
  "08-testing-and-debugging.md",
  "09-http-apis-and-django.md",
  "10-databases-and-transactions.md",
  "11-orms-migrations-and-performance.md",
  "12-concurrency-and-async-python.md",
  "13-backend-security.md",
  "14-caching-queues-and-system-design.md",
  "15-interview-practice.md",
  "16-monday-interview-guide.md",
  "17-predict-and-fix-traps.md",
  "18-one-page-concepts-and-scenarios.md"
];

// Append rather than insert to preserve existing lesson progress keys.
revisionLessons.push([
  "Advanced Python OOP",
  "Predict real object behavior: shared state, method binding, MRO, equality, descriptors and backend design.",
  [
    [
      "What is the type of a normally defined class Customer?",
      [
        "type",
        "object",
        "Customer"
      ],
      "A class is itself an object; its usual metaclass is type.",
      "class Customer:\n    pass\n\nprint(type(Customer).__name__)"
    ],
    [
      "What is printed?",
      [
        "[200] twice",
        "[200] then []",
        "[] twice"
      ],
      "Both instances resolve transactions to the same mutable class attribute.",
      "class Wallet:\n    transactions = []\n\na = Wallet()\nb = Wallet()\na.transactions.append(200)\nprint(a.transactions, b.transactions)"
    ],
    [
      "What is printed?",
      [
        "800 1000 1000",
        "800 800 800",
        "800 1000 800"
      ],
      "Integer subtraction produces a new value; assignment creates an instance attribute and shadows the class attribute.",
      "class Wallet:\n    balance = 1000\n\na = Wallet()\nb = Wallet()\na.balance -= 200\nprint(a.balance, b.balance, Wallet.balance)"
    ],
    [
      "What is printed?",
      [
        "[1] [2]",
        "[1, 2] [1, 2]",
        "[] [2]"
      ],
      "Reassigning b.items creates an instance attribute instead of mutating the list shared on the class.",
      "class Basket:\n    items = []\n\na = Basket()\nb = Basket()\na.items.append(1)\nb.items = [2]\nprint(a.items, b.items)"
    ],
    [
      "What is printed?",
      [
        "active",
        "blocked",
        "AttributeError"
      ],
      "Deleting the instance attribute exposes the inherited class attribute again.",
      "class Customer:\n    status = 'active'\n\nc = Customer()\nc.status = 'blocked'\ndel c.status\nprint(c.status)"
    ],
    [
      "What does a.__dict__ contain?",
      [
        "{'name': 'Anas'}",
        "{'name': 'Anas', 'status': 'active'}",
        "{}"
      ],
      "Normal class attributes are not copied into each instance dictionary.",
      "class Customer:\n    status = 'active'\n    def __init__(self, name):\n        self.name = name\n\na = Customer('Anas')"
    ],
    [
      "What is printed?",
      [
        "new followed by init",
        "init followed by new",
        "new only"
      ],
      "Normally __new__ returns the instance before __init__ sets its state.",
      "class Customer:\n    def __new__(cls):\n        print('new')\n        return super().__new__(cls)\n    def __init__(self):\n        print('init')\n\nCustomer()"
    ],
    [
      "What is printed?",
      [
        "42; init is skipped",
        "init followed by 42",
        "TypeError"
      ],
      "When __new__ returns an object that is not an instance of the requested class, that class's __init__ is not invoked.",
      "class Customer:\n    def __new__(cls):\n        return 42\n    def __init__(self):\n        print('init')\n\nprint(Customer())"
    ],
    [
      "Which call is equivalent to a.display() for a normal method?",
      [
        "Customer.display(a)",
        "Customer.display()",
        "a.display(a)"
      ],
      "A bound method supplies the instance as its first argument."
    ],
    [
      "What is printed?",
      [
        "True True",
        "False True",
        "True False"
      ],
      "A bound method stores its instance in __self__ and the original function in __func__.",
      "class Customer:\n    def display(self):\n        return 'hello'\n\na = Customer()\nm = a.display\nprint(m.__self__ is a, m.__func__ is Customer.display)"
    ],
    [
      "Which class does the inherited classmethod receive as cls?",
      [
        "PremiumCustomer",
        "Customer",
        "type"
      ],
      "A classmethod binds to the class through which it is accessed, including a subclass.",
      "class Customer:\n    @classmethod\n    def create(cls):\n        return cls()\n\nclass PremiumCustomer(Customer):\n    pass\n\nprint(type(PremiumCustomer.create()).__name__)"
    ],
    [
      "Which method has no automatically supplied self or cls?",
      [
        "@staticmethod",
        "@classmethod",
        "An ordinary instance method"
      ],
      "A staticmethod does not bind an implicit instance or class."
    ],
    [
      "What is printed?",
      [
        "D B C A",
        "D B A C",
        "D B A"
      ],
      "Cooperative super() follows D's MRO, so B delegates to C rather than directly to A.",
      "class A:\n    def run(self): print('A')\nclass B(A):\n    def run(self):\n        print('B')\n        super().run()\nclass C(A):\n    def run(self):\n        print('C')\n        super().run()\nclass D(B, C):\n    def run(self):\n        print('D')\n        super().run()\nD().run()"
    ],
    [
      "What is the purpose of double-leading underscores in __balance?",
      [
        "Name mangling to reduce accidental subclass conflicts",
        "Strict access control that cannot be bypassed",
        "Making the attribute static"
      ],
      "Python normally rewrites __balance to a name such as _Wallet__balance. It is not a security boundary."
    ],
    [
      "What is printed?",
      [
        "100",
        "999",
        "AttributeError"
      ],
      "A property is a data descriptor; it takes priority over an entry of the same name in the instance dictionary.",
      "class Wallet:\n    @property\n    def balance(self):\n        return 100\n\nw = Wallet()\nw.__dict__['balance'] = 999\nprint(w.balance)"
    ],
    [
      "What happens here?",
      [
        "TypeError",
        "True",
        "False"
      ],
      "Defining __eq__ without defining __hash__ normally makes the class unhashable, avoiding unsafe hash semantics.",
      "class Customer:\n    def __eq__(self, other):\n        return isinstance(other, Customer)\n\nhash(Customer())"
    ],
    [
      "Which rule must a hashable Customer obey?",
      [
        "If a == b, hash(a) == hash(b)",
        "If a != b, their hashes must differ",
        "If hash(a) == hash(b), a == b"
      ],
      "Hash collisions are permitted. Equal hashable objects must have equal hashes."
    ],
    [
      "What is wrong with this implementation?",
      [
        "Equal customers can have different hashes",
        "It is impossible to compare instances",
        "Sets never use __eq__"
      ],
      "Equality is based on id, so hashing name violates the equality/hash contract when names differ.",
      "class Customer:\n    def __init__(self, customer_id, name):\n        self.customer_id = customer_id\n        self.name = name\n    def __eq__(self, other):\n        if not isinstance(other, Customer):\n            return NotImplemented\n        return self.customer_id == other.customer_id\n    def __hash__(self):\n        return hash(self.name)"
    ],
    [
      "What should __eq__ return for an unsupported operand type?",
      [
        "NotImplemented",
        "NotImplementedError",
        "Always False"
      ],
      "Returning NotImplemented lets Python try the other operand's comparison implementation or its fallback."
    ],
    [
      "What is printed?",
      [
        "[100]",
        "FrozenInstanceError",
        "TypeError"
      ],
      "A frozen dataclass prevents normal field reassignment, not mutation of the objects contained in fields.",
      "from dataclasses import dataclass, field\n@dataclass(frozen=True)\nclass Wallet:\n    transactions: list = field(default_factory=list)\n\nw = Wallet()\nw.transactions.append(100)\nprint(w.transactions)"
    ],
    [
      "When does __getattr__ normally execute?",
      [
        "When normal attribute lookup raises AttributeError",
        "On every successful attribute access",
        "Only when a class is defined"
      ],
      "__getattr__ is a fallback for missing attributes; __getattribute__ runs on normal instance attribute access."
    ],
    [
      "What does this print?",
      [
        "fallback",
        "AttributeError",
        "None"
      ],
      "Normal lookup fails, so the __getattr__ hook supplies a fallback.",
      "class Config:\n    def __getattr__(self, name):\n        return 'fallback'\n\nprint(Config().missing)"
    ],
    [
      "What happens?",
      [
        "AttributeError",
        "An extra field is added",
        "The class is deleted"
      ],
      "With these slots and no instance dictionary, arbitrary new attributes cannot be set.",
      "class Customer:\n    __slots__ = ('name',)\n\nc = Customer()\nc.age = 30"
    ],
    [
      "What benefit does a Protocol offer a payment service?",
      [
        "Static structural typing: a compatible gateway need not inherit from the Protocol",
        "Automatic payment retries",
        "Automatic request validation at runtime"
      ],
      "A type checker can check the required methods without explicit inheritance; annotations alone do not enforce runtime validation."
    ],
    [
      "Why is a mutable class-level request cache risky in a backend service?",
      [
        "Requests using the class in one process can share state unexpectedly",
        "Python automatically locks every dictionary operation across transactions",
        "Every request receives a deep copy"
      ],
      "Shared state can leak across requests or race. Use correctly scoped state and synchronize or externalize shared data when needed."
    ],
    [
      "What is the better design for a service that supports multiple payment gateways?",
      [
        "Inject a gateway dependency that fulfills a clear interface",
        "Inherit from every gateway simultaneously",
        "Hardcode gateway credentials in the class"
      ],
      "Composition makes implementations replaceable and tests simpler."
    ],
    [
      "What is printed?",
      [
        "True",
        "False",
        "TypeError"
      ],
      "Two different objects can compare equal under a custom equality method. Identity and equality answer different questions.",
      "class Customer:\n    def __init__(self, customer_id):\n        self.customer_id = customer_id\n    def __eq__(self, other):\n        if not isinstance(other, Customer):\n            return NotImplemented\n        return self.customer_id == other.customer_id\n\na = Customer(101)\nb = Customer(101)\nprint(a == b and a is not b)"
    ],
    [
      "What is printed?",
      [
        "patched",
        "original",
        "TypeError"
      ],
      "Normal methods are non-data descriptors, so an instance attribute with the same name shadows them.",
      "class Service:\n    def run(self): return 'original'\n\ns = Service()\ns.run = lambda: 'patched'\nprint(s.run())"
    ],
    [
      "What does a descriptor define to customize attribute reads?",
      [
        "__get__",
        "__call__",
        "__iter__"
      ],
      "The descriptor protocol allows a class attribute to control reads using __get__, and optionally writes or deletion."
    ],
    [
      "What is the biggest risk of using mutable fields involved in equality and hashing as dictionary keys?",
      [
        "Changing them can make an existing key unreachable by normal lookup",
        "Dictionary keys are automatically copied",
        "Python always rehashes all keys after mutation"
      ],
      "Hash-based collections assume a key's hash stays stable for its lifetime in the collection."
    ]
  ],
  [
    [
      "How does a class attribute differ from an instance attribute?",
      "A class attribute lives on the class and may be shared; an instance attribute lives on that object and can shadow an ordinary class attribute."
    ],
    [
      "What is attribute shadowing?",
      "An instance attribute of the same name can take precedence over an ordinary inherited attribute; data descriptors have higher priority."
    ],
    [
      "What is the difference between __new__ and __init__?",
      "__new__ creates or returns the instance. __init__ initializes an already created instance and must return None."
    ],
    [
      "What is method binding?",
      "Accessing a normal class function through an instance produces a bound method that automatically supplies the instance."
    ],
    [
      "What is the difference between instance, class and static methods?",
      "Instance methods receive self; classmethods receive cls; staticmethods receive no implicit instance or class."
    ],
    [
      "What does super() do in multiple inheritance?",
      "It searches after the defining class in the MRO of the actual object or class."
    ],
    [
      "What is name mangling?",
      "Changing names such as __balance to _Wallet__balance to reduce accidental naming conflicts; not strong privacy."
    ],
    [
      "What is the equality/hash contract?",
      "Equal hashable values must share a hash, and each key's hash must stay stable while used in a hash collection."
    ],
    [
      "What is a data descriptor?",
      "A descriptor with __set__ or __delete__; a readable data descriptor takes precedence over the instance dictionary. A property is a common example."
    ],
    [
      "How do __getattribute__ and __getattr__ differ?",
      "Normal attribute accesses go through __getattribute__; __getattr__ is a fallback if the ordinary lookup raises AttributeError."
    ],
    [
      "What does __slots__ change?",
      "It declares slot-backed attributes and may eliminate the instance dictionary and reduce memory, depending on the inheritance layout."
    ],
    [
      "Why can composition be better than inheritance?",
      "A service can depend on an interface and swap implementations without coupling itself to another object's inheritance hierarchy."
    ]
  ],
  [
    [
      "Give every Wallet instance its own transaction list.",
      "class Wallet:\n    def __init__(self):\n        ___.transactions = []",
      [
        "self"
      ],
      "Assign to the current instance."
    ],
    [
      "Implement a classmethod alternate constructor.",
      "class Customer:\n    def __init__(self, name):\n        self.name = name\n\n    @___\n    def from_name(cls, name):\n        return cls(name)",
      [
        "classmethod"
      ],
      "The class must be supplied automatically."
    ],
    [
      "Return the correct new instance using a cooperative call.",
      "class Customer:\n    def __new__(cls):\n        return ___",
      [
        "super().__new__(cls)"
      ],
      "The parent implementation allocates the object."
    ],
    [
      "Access the original function associated with a bound method.",
      "bound = customer.display\noriginal_function = ___",
      [
        "bound.__func__"
      ],
      "Inspect the underlying function using the bound method attribute."
    ],
    [
      "Implement a hash consistent with equality based on an immutable customer ID.",
      "def __hash__(self):\n    return hash(___)",
      [
        "self.customer_id"
      ],
      "Use the same stable field that equality compares."
    ],
    [
      "Return the correct sentinel when equality cannot compare the other operand.",
      "def __eq__(self, other):\n    if not isinstance(other, Customer):\n        return ___\n    return self.customer_id == other.customer_id",
      [
        "NotImplemented"
      ],
      "Return the sentinel, not an exception."
    ],
    [
      "Expose balance as a managed read-only attribute.",
      "class Wallet:\n    def __init__(self):\n        self._balance = 1000\n    @___\n    def balance(self):\n        return self._balance",
      [
        "property"
      ],
      "Attribute syntax should call the getter."
    ],
    [
      "Give each dataclass its own list.",
      "from dataclasses import dataclass, field\n@dataclass\nclass Wallet:\n    transactions: list = field(___=list)",
      [
        "default_factory"
      ],
      "Call the list constructor separately for every instance."
    ]
  ]
]);
revisionNotes.push('19-advanced-python-oop.md');
