const questionsData = {
  variables: [
    {
      question: "Which of the following is a valid variable name in Python?",
      answers: [
        { text: "1variable", correct: false },
        { text: "_variable", correct: true },
        { text: "variable-name", correct: false },
        { text: "variable name", correct: false }
      ]
    },
    {
      question: "Which keyword is used to declare a variable in Python?",
      answers: [
        { text: "let", correct: false },
        { text: "var", correct: false },
        { text: "define", correct: false },
        { text: "No keyword needed", correct: true }
      ]
    },
    {
      question: "How do you assign a value to a variable?",
      answers: [
        { text: "x == 5", correct: false },
        { text: "x := 5", correct: false },
        { text: "x = 5", correct: true },
        { text: "assign x to 5", correct: false }
      ]
    },
    {
      question: "Which of these is NOT allowed as a variable name?",
      answers: [
        { text: "var1", correct: false },
        { text: "_name", correct: false },
        { text: "123abc", correct: true },
        { text: "variable_name", correct: false }
      ]
    },
    {
      question: "What symbol is used for assignment in Python?",
      answers: [
        { text: "=", correct: true },
        { text: "==", correct: false },
        { text: ":=", correct: false },
        { text: "->", correct: false }
      ]
    },
    {
      question: "What will be the output of: x = 5; print(x)?",
      answers: [
        { text: "x", correct: false },
        { text: "5", correct: true },
        { text: "None", correct: false },
        { text: "Error", correct: false }
      ]
    },
    {
      question: "Which of the following can be used as a variable name?",
      answers: [
        { text: "class", correct: false },
        { text: "myVar", correct: true },
        { text: "def", correct: false },
        { text: "2value", correct: false }
      ]
    },
    {
      question: "Which function returns the memory address of a variable?",
      answers: [
        { text: "id()", correct: true },
        { text: "type()", correct: false },
        { text: "loc()", correct: false },
        { text: "address()", correct: false }
      ]
    },
    {
      question: "What does Python use to store variable values?",
      answers: [
        { text: "Registers", correct: false },
        { text: "Objects", correct: true },
        { text: "Pointers", correct: false },
        { text: "Arrays", correct: false }
      ]
    },
    {
      question: "What happens if you use a variable before assigning a value?",
      answers: [
        { text: "It uses default 0", correct: false },
        { text: "It causes NameError", correct: true },
        { text: "It assigns None", correct: false },
        { text: "It crashes Python", correct: false }
      ]
    },
    {
      question: "Which of these is a global variable scope keyword?",
      answers: [
        { text: "global", correct: true },
        { text: "universal", correct: false },
        { text: "public", correct: false },
        { text: "extern", correct: false }
      ]
    },
    {
      question: "What is the default value of an uninitialized variable in Python?",
      answers: [
        { text: "0", correct: false },
        { text: "None", correct: false },
        { text: "Error", correct: true },
        { text: "Empty string", correct: false }
      ]
    },
    {
      question: "Which character is allowed in variable names?",
      answers: [
        { text: "-", correct: false },
        { text: "_", correct: true },
        { text: "#", correct: false },
        { text: "@", correct: false }
      ]
    },
    {
      question: "Which of the following is a correct assignment?",
      answers: [
        { text: "x == 10", correct: false },
        { text: "10 = x", correct: false },
        { text: "x = 10", correct: true },
        { text: "int x = 10", correct: false }
      ]
    },
    {
      question: "How can you declare multiple variables in one line?",
      answers: [
        { text: "x = y = z = 10", correct: true },
        { text: "x == y == z == 10", correct: false },
        { text: "var x, y, z = 10", correct: false },
        { text: "declare(x, y, z = 10)", correct: false }
      ]
    },
    {
      question: "Which function gives the type of a variable?",
      answers: [
        { text: "typeof()", correct: false },
        { text: "type()", correct: true },
        { text: "data()", correct: false },
        { text: "class()", correct: false }
      ]
    },
    {
      question: "Which variable naming convention is recommended in Python?",
      answers: [
        { text: "camelCase", correct: false },
        { text: "snake_case", correct: true },
        { text: "PascalCase", correct: false },
        { text: "kebab-case", correct: false }
      ]
    },
    {
      question: "What will happen if you assign x = y = [1,2,3]?",
      answers: [
        { text: "x and y point to same list", correct: true },
        { text: "x and y point to different lists", correct: false },
        { text: "Error", correct: false },
        { text: "Creates copy automatically", correct: false }
      ]
    },
    {
      question: "Which of these is NOT a valid Python identifier?",
      answers: [
        { text: "_myVar", correct: false },
        { text: "myVar2", correct: false },
        { text: "while", correct: true },
        { text: "My_var", correct: false }
      ]
    },
    {
      question: "Which of the following is used for variable interpolation in strings?",
      answers: [
        { text: "{}", correct: false },
        { text: "f-string", correct: true },
        { text: "concat()", correct: false },
        { text: "%s", correct: false }
      ]
    },
    {
      question: "What is the result of: a, b = 5, 10?",
      answers: [
        { text: "a=5, b=10", correct: true },
        { text: "a=10, b=5", correct: false },
        { text: "a=(5,10)", correct: false },
        { text: "Error", correct: false }
      ]
    },
    {
      question: "What happens if you assign a value to an existing variable?",
      answers: [
        { text: "Python throws error", correct: false },
        { text: "Value is overwritten", correct: true },
        { text: "Both values stored", correct: false },
        { text: "Variable deleted", correct: false }
      ]
    },
    {
      question: "Which function returns all variables defined in the current scope?",
      answers: [
        { text: "dir()", correct: true },
        { text: "vars()", correct: false },
        { text: "locals()", correct: false },
        { text: "globals()", correct: false }
      ]
    },
    {
      question: "What will be the result of del x?",
      answers: [
        { text: "Deletes value but not variable", correct: false },
        { text: "Deletes variable completely", correct: true },
        { text: "Sets variable to None", correct: false },
        { text: "Throws syntax error", correct: false }
      ]
    },
    {
      question: "Which keyword is used to access outer scope variables inside functions?",
      answers: [
        { text: "global", correct: false },
        { text: "nonlocal", correct: true },
        { text: "outer", correct: false },
        { text: "parent", correct: false }
      ]
    },
    {
      question: "Which type of variable is shared across all instances of a class?",
      answers: [
        { text: "Local variable", correct: false },
        { text: "Instance variable", correct: false },
        { text: "Class variable", correct: true },
        { text: "Private variable", correct: false }
      ]
    },
    {
      question: "Which of the following is a dynamic feature of Python variables?",
      answers: [
        { text: "Explicit declaration needed", correct: false },
        { text: "Type can change at runtime", correct: true },
        { text: "Fixed type once declared", correct: false },
        { text: "Must declare as var", correct: false }
      ]
    },
    {
      question: "Which operator is used for variable assignment?",
      answers: [
        { text: ":", correct: false },
        { text: "=", correct: true },
        { text: "==", correct: false },
        { text: "->", correct: false }
      ]
    },
    {
      question: "How do you swap variables in Python?",
      answers: [
        { text: "swap(x,y)", correct: false },
        { text: "x,y = y,x", correct: true },
        { text: "temp = x; x=y; y=temp", correct: false },
        { text: "x <-> y", correct: false }
      ]
    },
    {
      question: "Which function gives current variables in dictionary form?",
      answers: [
        { text: "vars()", correct: true },
        { text: "globals()", correct: false },
        { text: "locals()", correct: false },
        { text: "all()", correct: false }
      ]
    },
    {
      question: "What does globals() return?",
      answers: [
        { text: "List of global variables", correct: false },
        { text: "Dictionary of global symbols", correct: true },
        { text: "Local variables only", correct: false },
        { text: "Memory location", correct: false }
      ]
    },
    {
      question: "Which of these can be variable names?",
      answers: [
        { text: "if", correct: false },
        { text: "name_1", correct: true },
        { text: "while", correct: false },
        { text: "2ndVar", correct: false }
      ]
    },
    {
      question: "What happens when two variables reference the same list?",
      answers: [
        { text: "They act independently", correct: false },
        { text: "Changes affect both variables", correct: true },
        { text: "Python copies automatically", correct: false },
        { text: "Error", correct: false }
      ]
    },
    {
      question: "What is the scope of variables declared inside functions?",
      answers: [
        { text: "Global scope", correct: false },
        { text: "Local scope", correct: true },
        { text: "Universal scope", correct: false },
        { text: "Shared scope", correct: false }
      ]
    },
    {
      question: "Which of the following statements about Python variables is true?",
      answers: [
        { text: "They are statically typed", correct: false },
        { text: "They are dynamically typed", correct: true },
        { text: "They require type declaration", correct: false },
        { text: "They cannot change type", correct: false }
      ]
    },
    {
      question: "Which variable naming style is preferred for constants?",
      answers: [
        { text: "lowercase", correct: false },
        { text: "snake_case", correct: false },
        { text: "UPPERCASE", correct: true },
        { text: "camelCase", correct: false }
      ]
    },
    {
      question: "Which function gives local variable dictionary?",
      answers: [
        { text: "locals()", correct: true },
        { text: "globals()", correct: false },
        { text: "vars()", correct: false },
        { text: "id()", correct: false }
      ]
    },
    {
      question: "What happens when you assign None to a variable?",
      answers: [
        { text: "Deletes variable", correct: false },
        { text: "Assigns a NoneType value", correct: true },
        { text: "Assigns empty string", correct: false },
        { text: "Assigns 0", correct: false }
      ]
    },
    {
      question: "Which type of variables are declared inside methods but outside any block?",
      answers: [
        { text: "Instance variables", correct: true },
        { text: "Class variables", correct: false },
        { text: "Local variables", correct: false },
        { text: "Static variables", correct: false }
      ]
    },
    {
      question: "What will happen if we assign: a = b = c = 0?",
      answers: [
        { text: "All three variables store reference to same int", correct: true },
        { text: "Different copies of int stored", correct: false },
        { text: "Syntax Error", correct: false },
        { text: "Only 'a' is assigned", correct: false }
      ]
    },
    {
      question: "Which built-in function can check if variable exists in locals?",
      answers: [
        { text: "'x' in locals()", correct: true },
        { text: "hasVar(x)", correct: false },
        { text: "exists(x)", correct: false },
        { text: "isVar(x)", correct: false }
      ]
    },
    {
      question: "What does isinstance(x,int) do?",
      answers: [
        { text: "Checks if x is variable", correct: false },
        { text: "Checks if x is int type", correct: true },
        { text: "Assigns int type to x", correct: false },
        { text: "Converts x to int", correct: false }
      ]
    },
    {
      question: "Which symbol is used for walrus operator introduced in Python 3.8?",
      answers: [
        { text: ":=", correct: true },
        { text: "=>", correct: false },
        { text: "->", correct: false },
        { text: "::", correct: false }
      ]
    },
    {
      question: "Which function lists all built-in variables?",
      answers: [
        { text: "dir(__builtins__)", correct: true },
        { text: "listVars()", correct: false },
        { text: "showBuiltins()", correct: false },
        { text: "vars()", correct: false }
      ]
    },
    {
      question: "What does the 'global' keyword do?",
      answers: [
        { text: "Declares a new variable", correct: false },
        { text: "Allows modifying global variable inside function", correct: true },
        { text: "Makes variable constant", correct: false },
        { text: "Deletes variable", correct: false }
      ]
    },
    {
      question: "Which of the following is a valid Python variable name?",
      answers: [
        { text: "total$sum", correct: false },
        { text: "_total_sum", correct: true },
        { text: "total-sum", correct: false },
        { text: "sum total", correct: false }
      ]
    },
    {
      question: "What will be the output of: a=5; b=a; a=10; print(b)?",
      answers: [
        { text: "10", correct: false },
        { text: "5", correct: true },
        { text: "None", correct: false },
        { text: "Error", correct: false }
      ]
    },
    {
      question: "Which built-in function returns the unique identifier for a variable?",
      answers: [
        { text: "id()", correct: true },
        { text: "identity()", correct: false },
        { text: "hash()", correct: false },
        { text: "uuid()", correct: false }
      ]
    },
    {
      question: "Which variable naming style is discouraged in Python?",
      answers: [
        { text: "snake_case", correct: false },
        { text: "camelCase", correct: true },
        { text: "PascalCase", correct: false },
        { text: "ALL_CAPS", correct: false }
      ]
    },
    {
  question: "What is the value of variable x after this code: x, y = 10, 20; x, y = y, x?",
  answers: [
    { text: "10", correct: false },
    { text: "20", correct: true },
    { text: "30", correct: false },
    { text: "Error", correct: false }
  ]
}
  ],
  loops: [
  {
    question: "Which loop is most commonly used to iterate over a list in Python?",
    answers: [
      { text: "while", correct: false },
      { text: "for", correct: true },
      { text: "do-while", correct: false },
      { text: "foreach", correct: false }
    ]
  },
  {
    question: "What does the `break` keyword do in a loop?",
    answers: [
      { text: "Restarts the loop", correct: false },
      { text: "Skips current iteration", correct: false },
      { text: "Exits the loop entirely", correct: true },
      { text: "Pauses the loop", correct: false }
    ]
  },
  {
    question: "Which keyword skips only the current iteration of a loop?",
    answers: [
      { text: "pass", correct: false },
      { text: "continue", correct: true },
      { text: "break", correct: false },
      { text: "skip", correct: false }
    ]
  },
  {
    question: "What is the output of: for i in range(3): print(i)?",
    answers: [
      { text: "1 2 3", correct: false },
      { text: "0 1 2", correct: true },
      { text: "0 1 2 3", correct: false },
      { text: "None", correct: false }
    ]
  },
  {
    question: "What will `while True:` without break create?",
    answers: [
      { text: "One-time loop", correct: false },
      { text: "Syntax error", correct: false },
      { text: "Infinite loop", correct: true },
      { text: "Conditional loop", correct: false }
    ]
  },
  {
    question: "Which function is used to generate a number sequence?",
    answers: [
      { text: "sequence()", correct: false },
      { text: "range()", correct: true },
      { text: "loop()", correct: false },
      { text: "series()", correct: false }
    ]
  },
  {
    question: "What does `for i in range(1, 5, 2)` generate?",
    answers: [
      { text: "1 2 3 4", correct: false },
      { text: "1 3", correct: true },
      { text: "1 3 5", correct: false },
      { text: "2 4", correct: false }
    ]
  },
  {
    question: "Which loop is condition-based in Python?",
    answers: [
      { text: "for loop", correct: false },
      { text: "while loop", correct: true },
      { text: "foreach loop", correct: false },
      { text: "repeat loop", correct: false }
    ]
  },
  {
    question: "What will `range(5)` return?",
    answers: [
      { text: "[1, 2, 3, 4, 5]", correct: false },
      { text: "[0, 1, 2, 3, 4]", correct: true },
      { text: "[0, 1, 2, 3, 4, 5]", correct: false },
      { text: "[1, 2, 3, 4]", correct: false }
    ]
  },
  {
    question: "What does `pass` do inside a loop?",
    answers: [
      { text: "Exits loop", correct: false },
      { text: "Skips to next iteration", correct: false },
      { text: "Does nothing", correct: true },
      { text: "Pauses execution", correct: false }
    ]
  },

  // Remaining 40 questions follow (batching for space)
  {
    question: "Which keyword is used to exit a while loop?",
    answers: [
      { text: "stop", correct: false },
      { text: "end", correct: false },
      { text: "break", correct: true },
      { text: "exit", correct: false }
    ]
  },
  {
    question: "How many times will this loop run: `for i in range(2, 7)`?",
    answers: [
      { text: "4", correct: false },
      { text: "5", correct: true },
      { text: "6", correct: false },
      { text: "3", correct: false }
    ]
  },
  {
    question: "Can `range()` be used in a while loop?",
    answers: [
      { text: "Yes", correct: true },
      { text: "No", correct: false },
      { text: "Only in Python 2", correct: false },
      { text: "Only with list()", correct: false }
    ]
  },
  {
    question: "What is the output of: `for i in range(1, 6): if i==3: break; print(i)`?",
    answers: [
      { text: "1 2", correct: true },
      { text: "1 2 3", correct: false },
      { text: "3", correct: false },
      { text: "None", correct: false }
    ]
  },
  {
    question: "What type of loop is this: `while x > 0:`?",
    answers: [
      { text: "Count-controlled", correct: false },
      { text: "Condition-controlled", correct: true },
      { text: "Fixed loop", correct: false },
      { text: "Infinite loop", correct: false }
    ]
  },
  {
    question: "Which keyword ensures code executes no matter what in a loop?",
    answers: [
      { text: "finally", correct: false },
      { text: "else", correct: true },
      { text: "try", correct: false },
      { text: "pass", correct: false }
    ]
  },
  {
    question: "What does `else` with a loop do?",
    answers: [
      { text: "Runs if loop breaks", correct: false },
      { text: "Runs only if loop exits naturally", correct: true },
      { text: "Runs before loop", correct: false },
      { text: "Runs only on error", correct: false }
    ]
  },
  {
    question: "Which loop guarantees at least one execution?",
    answers: [
      { text: "for", correct: false },
      { text: "while", correct: false },
      { text: "do-while", correct: true },
      { text: "loop()", correct: false }
    ]
  },
  {
    question: "Which Python version does not support `do-while` loop?",
    answers: [
      { text: "All versions", correct: true },
      { text: "Python 3 only", correct: false },
      { text: "Python 2 only", correct: false },
      { text: "Python 3.11+", correct: false }
    ]
  },
  {
    question: "What is the output of: `for i in range(3): print('Hi')`?",
    answers: [
      { text: "Hi Hi", correct: false },
      { text: "Hi Hi Hi", correct: true },
      { text: "HiHiHi", correct: false },
      { text: "3", correct: false }
    ]
  },
  {
    question: "What is the result of: `for i in range(1, 10, 3): print(i)`?",
    answers: [
      { text: "1 4 7 10", correct: false },
      { text: "1 4 7", correct: true },
      { text: "1 3 5 7 9", correct: false },
      { text: "1 2 3", correct: false }
    ]
  },
  {
    question: "What happens if you forget to update a condition in a while loop?",
    answers: [
      { text: "It runs faster", correct: false },
      { text: "It ends early", correct: false },
      { text: "It creates an infinite loop", correct: true },
      { text: "Syntax error", correct: false }
    ]
  },
  {
    question: "Which is true about `range(5, 1)`?",
    answers: [
      { text: "Returns 5 4 3 2", correct: false },
      { text: "Returns nothing", correct: true },
      { text: "Returns 5 4", correct: false },
      { text: "Returns 1 2 3 4 5", correct: false }
    ]
  },
  {
    question: "Which of the following is a valid loop in Python?",
    answers: [
      { text: "repeat 5 times:", correct: false },
      { text: "for i in 1 to 5:", correct: false },
      { text: "for i in range(5):", correct: true },
      { text: "loop(5)", correct: false }
    ]
  },
  {
    question: "What happens when `continue` is used in a loop?",
    answers: [
      { text: "Loop ends", correct: false },
      { text: "Loop restarts", correct: false },
      { text: "Skips to next iteration", correct: true },
      { text: "Throws error", correct: false }
    ]
  },
  {
    question: "Which loop is used when the number of iterations is not known?",
    answers: [
      { text: "for", correct: false },
      { text: "while", correct: true },
      { text: "range", correct: false },
      { text: "repeat", correct: false }
    ]
  },
  {
    question: "What is the use of `enumerate()` in loops?",
    answers: [
      { text: "Counts elements manually", correct: false },
      { text: "Returns index and value", correct: true },
      { text: "Reverses the loop", correct: false },
      { text: "Skips None values", correct: false }
    ]
  },
  {
    question: "What will `for i in reversed(range(3))` print?",
    answers: [
      { text: "0 1 2", correct: false },
      { text: "2 1 0", correct: true },
      { text: "3 2 1", correct: false },
      { text: "Syntax error", correct: false }
    ]
  },
  {
    question: "What does `zip()` return in a loop?",
    answers: [
      { text: "Reversed values", correct: false },
      { text: "Pairs of items", correct: true },
      { text: "Sorted elements", correct: false },
      { text: "Only index values", correct: false }
    ]
  },
  {
    question: "What is the output of: `for x in [1,2,3]: print(x*x)`?",
    answers: [
      { text: "1 2 3", correct: false },
      { text: "1 4 9", correct: true },
      { text: "x x x", correct: false },
      { text: "Error", correct: false }
    ]
  },
  {
    question: "Can a loop have an else block in Python?",
    answers: [
      { text: "No", correct: false },
      { text: "Yes", correct: true },
      { text: "Only for loops", correct: false },
      { text: "Only while loops", correct: false }
    ]
  },
  {
    question: "Which loop is faster for fixed-size iterations?",
    answers: [
      { text: "while", correct: false },
      { text: "for", correct: true },
      { text: "repeat", correct: false },
      { text: "loop()", correct: false }
    ]
  },
  {
    question: "What is the output of: `sum = 0; for i in range(3): sum += i; print(sum)`?",
    answers: [
      { text: "3", correct: false },
      { text: "6", correct: false },
      { text: "3", correct: true },
      { text: "1", correct: false }
    ]
  },
  {
    question: "Which of the following will raise an error?",
    answers: [
      { text: "for i in 5:", correct: true },
      { text: "for i in range(5):", correct: false },
      { text: "while True:", correct: false },
      { text: "for i in [1,2,3]:", correct: false }
    ]
  },
  {
    question: "Which is best to use for iterating over dictionary keys?",
    answers: [
      { text: "for key in dict", correct: true },
      { text: "for dict in key", correct: false },
      { text: "for key from dict", correct: false },
      { text: "for each key in dict", correct: false }
    ]
  },
  {
    question: "What is the scope of a variable defined inside a loop?",
    answers: [
      { text: "Global", correct: false },
      { text: "Local to the loop", correct: true },
      { text: "Class level", correct: false },
      { text: "Shared", correct: false }
    ]
  },
  {
    question: "Which loop is most readable for a fixed number of steps?",
    answers: [
      { text: "while", correct: false },
      { text: "for", correct: true },
      { text: "goto", correct: false },
      { text: "recursive", correct: false }
    ]
  },
  {
    question: "How many times does `for i in range(1, 2):` run?",
    answers: [
      { text: "0", correct: false },
      { text: "1", correct: true },
      { text: "2", correct: false },
      { text: "Infinite", correct: false }
    ]
  },
  {
    question: "What does `range(0)` return?",
    answers: [
      { text: "[0]", correct: false },
      { text: "[]", correct: true },
      { text: "None", correct: false },
      { text: "[1]", correct: false }
    ]
  },
  {
    question: "What is true about a nested loop?",
    answers: [
      { text: "Only one loop runs", correct: false },
      { text: "One loop inside another", correct: true },
      { text: "Loops in reverse", correct: false },
      { text: "Loop on same level", correct: false }
    ]
  },
  {
  question: "What is the output of: for i in range(-2, 2): print(i, end=' ')?",
  answers: [
    { text: "-2 -1 0 1", correct: true },
    { text: "-2 -1 0", correct: false },
    { text: "0 1", correct: false },
    { text: "-2 -1 1 2", correct: false }
  ]
},
{
  question: "Which of the following loops can be infinite without proper condition updates?",
  answers: [
    { text: "for", correct: false },
    { text: "while", correct: true },
    { text: "both for and while", correct: true },
    { text: "none", correct: false }
  ]
},
{
  question: "What will `for i in []: print(i)` output?",
  answers: [
    { text: "0", correct: false },
    { text: "Nothing", correct: true },
    { text: "Error", correct: false },
    { text: "None", correct: false }
  ]
},
{
  question: "What is the output of: for i in range(1, 5): print(i*'a')?",
  answers: [
    { text: "a aa aaa aaaa", correct: true },
    { text: "1 2 3 4", correct: false },
    { text: "aaaa", correct: false },
    { text: "Error", correct: false }
  ]
},
{
  question: "Which function allows looping with index and value together?",
  answers: [
    { text: "enumerate()", correct: true },
    { text: "zip()", correct: false },
    { text: "items()", correct: false },
    { text: "index()", correct: false }
  ]
},
{
  question: "What will happen if you use `break` in a nested loop?",
  answers: [
    { text: "Breaks only inner loop", correct: true },
    { text: "Breaks all loops", correct: false },
    { text: "Skips current iteration", correct: false },
    { text: "Throws error", correct: false }
  ]
},
{
  question: "What is the output of: for i in range(3): for j in range(2): print(i,j)?",
  answers: [
    { text: "Pairs (0,0) (0,1) (1,0) (1,1) (2,0) (2,1)", correct: true },
    { text: "0 1 2", correct: false },
    { text: "3 2", correct: false },
    { text: "Error", correct: false }
  ]
},
{
  question: "Which built-in function can directly loop through dictionary items?",
  answers: [
    { text: "dict.items()", correct: true },
    { text: "dict.values()", correct: false },
    { text: "dict.keys()", correct: false },
    { text: "dict.loop()", correct: false }
  ]
},
{
  question: "What is the output of: for i in 'PY': print(i)?",
  answers: [
    { text: "P Y", correct: true },
    { text: "PY", correct: false },
    { text: "['P','Y']", correct: false },
    { text: "Error", correct: false }
  ]
},
{
  question: "Which loop construct is considered more Pythonic when iterating over a sequence?",
  answers: [
    { text: "for", correct: true },
    { text: "while", correct: false },
    { text: "goto", correct: false },
    { text: "do-while", correct: false }
  ]
}
],
  datatypes: [
    {
      question: "Which of the following is an immutable data type in Python?",
      answers: [
        { text: "List", correct: false },
        { text: "Tuple", correct: true },
        { text: "Dictionary", correct: false },
        { text: "Set", correct: false }
      ]
    },
    {
      question: "What is the output of type(3.14)?",
      answers: [
        { text: "<class 'int'>", correct: false },
        { text: "<class 'float'>", correct: true },
        { text: "<class 'complex'>", correct: false },
        { text: "<class 'str'>", correct: false }
      ]
    },
    {
      question: "Which function gives the memory address of an object?",
      answers: [
        { text: "addr()", correct: false },
        { text: "id()", correct: true },
        { text: "loc()", correct: false },
        { text: "address()", correct: false }
      ]
    },
    {
      question: "Which data type is used to store True or False values?",
      answers: [
        { text: "str", correct: false },
        { text: "bool", correct: true },
        { text: "int", correct: false },
        { text: "float", correct: false }
      ]
    },
    {
      question: "What is the default data type of a number like 10 in Python?",
      answers: [
        { text: "float", correct: false },
        { text: "int", correct: true },
        { text: "str", correct: false },
        { text: "bool", correct: false }
      ]
    },
    {
      question: "Which of these is a sequence data type?",
      answers: [
        { text: "List", correct: true },
        { text: "Set", correct: false },
        { text: "Dictionary", correct: false },
        { text: "Boolean", correct: false }
      ]
    },
    {
      question: "What is the output of type('Python')?",
      answers: [
        { text: "<class 'str'>", correct: true },
        { text: "<class 'list'>", correct: false },
        { text: "<class 'tuple'>", correct: false },
        { text: "<class 'dict'>", correct: false }
      ]
    },
    {
      question: "Which of these data types allows duplicate values?",
      answers: [
        { text: "Set", correct: false },
        { text: "Tuple", correct: true },
        { text: "Dictionary", correct: false },
        { text: "Boolean", correct: false }
      ]
    },
    {
      question: "Which of these cannot be a key in a dictionary?",
      answers: [
        { text: "Tuple", correct: false },
        { text: "List", correct: true },
        { text: "Integer", correct: false },
        { text: "String", correct: false }
      ]
    },
    {
      question: "What is the data type of range(5)?",
      answers: [
        { text: "list", correct: false },
        { text: "range", correct: true },
        { text: "tuple", correct: false },
        { text: "dict", correct: false }
      ]
    },
    {
      question: "What is the type of value returned by input() function in Python?",
      answers: [
        { text: "int", correct: false },
        { text: "str", correct: true },
        { text: "float", correct: false },
        { text: "bool", correct: false }
      ]
    },
    {
      question: "Which of the following is NOT a numeric data type in Python?",
      answers: [
        { text: "int", correct: false },
        { text: "float", correct: false },
        { text: "complex", correct: false },
        { text: "string", correct: true }
      ]
    },
    {
      question: "Which of these represents a complex number in Python?",
      answers: [
        { text: "10j", correct: true },
        { text: "j10", correct: false },
        { text: "10i", correct: false },
        { text: "i10", correct: false }
      ]
    },
    {
      question: "Which collection data type does not allow duplicate values?",
      answers: [
        { text: "list", correct: false },
        { text: "set", correct: true },
        { text: "tuple", correct: false },
        { text: "string", correct: false }
      ]
    },
    {
      question: "What is the output of type(True)?",
      answers: [
        { text: "<class 'int'>", correct: false },
        { text: "<class 'bool'>", correct: true },
        { text: "<class 'str'>", correct: false },
        { text: "<class 'float'>", correct: false }
      ]
    },
    {
      question: "Which of the following is mutable?",
      answers: [
        { text: "tuple", correct: false },
        { text: "list", correct: true },
        { text: "string", correct: false },
        { text: "int", correct: false }
      ]
    },
    {
      question: "What is the type of None in Python?",
      answers: [
        { text: "<class 'NoneType'>", correct: true },
        { text: "<class 'str'>", correct: false },
        { text: "<class 'bool'>", correct: false },
        { text: "<class 'object'>", correct: false }
      ]
    },
    {
      question: "Which operator is used to check data type identity?",
      answers: [
        { text: "==", correct: false },
        { text: "is", correct: true },
        { text: "equals", correct: false },
        { text: "===", correct: false }
      ]
    },
    {
      question: "What is the type of []?",
      answers: [
        { text: "tuple", correct: false },
        { text: "list", correct: true },
        { text: "dict", correct: false },
        { text: "set", correct: false }
      ]
    },
    {
      question: "What is the type of {} in Python 3?",
      answers: [
        { text: "set", correct: false },
        { text: "dict", correct: true },
        { text: "list", correct: false },
        { text: "tuple", correct: false }
      ]
    },
        {
      question: "What is the data type of (1,)?",
      answers: [
        { text: "int", correct: false },
        { text: "tuple", correct: true },
        { text: "list", correct: false },
        { text: "set", correct: false }
      ]
    },
    {
      question: "What is the type of b'Python'?",
      answers: [
        { text: "str", correct: false },
        { text: "bytes", correct: true },
        { text: "list", correct: false },
        { text: "tuple", correct: false }
      ]
    },
    {
      question: "Which data type is ordered and mutable?",
      answers: [
        { text: "set", correct: false },
        { text: "list", correct: true },
        { text: "tuple", correct: false },
        { text: "dict", correct: false }
      ]
    },
    {
      question: "Which of these is a valid dictionary key?",
      answers: [
        { text: "[1,2,3]", correct: false },
        { text: "(1,2,3)", correct: true },
        { text: "{1,2,3}", correct: false },
        { text: "{'a':1}", correct: false }
      ]
    },
    {
      question: "Which of these will create an empty set?",
      answers: [
        { text: "{}", correct: false },
        { text: "set()", correct: true },
        { text: "[]", correct: false },
        { text: "()", correct: false }
      ]
    },
    {
      question: "What is the output type of 10/2 in Python 3?",
      answers: [
        { text: "int", correct: false },
        { text: "float", correct: true },
        { text: "str", correct: false },
        { text: "bool", correct: false }
      ]
    },
    {
      question: "Which built-in function is used to convert a string to integer?",
      answers: [
        { text: "float()", correct: false },
        { text: "int()", correct: true },
        { text: "str()", correct: false },
        { text: "bool()", correct: false }
      ]
    },
    {
      question: "What is the output type of bool(0)?",
      answers: [
        { text: "int", correct: false },
        { text: "bool", correct: true },
        { text: "float", correct: false },
        { text: "NoneType", correct: false }
      ]
    },
    {
      question: "What is the data type of {'a', 'b', 'c'}?",
      answers: [
        { text: "list", correct: false },
        { text: "set", correct: true },
        { text: "tuple", correct: false },
        { text: "dict", correct: false }
      ]
    },
    {
      question: "Which of these is immutable?",
      answers: [
        { text: "tuple", correct: true },
        { text: "list", correct: false },
        { text: "set", correct: false },
        { text: "dict", correct: false }
      ]
    },
    {
      question: "What is the data type of 3 + 4j?",
      answers: [
        { text: "complex", correct: true },
        { text: "float", correct: false },
        { text: "int", correct: false },
        { text: "str", correct: false }
      ]
    },
    {
      question: "Which function gives the type of a variable?",
      answers: [
        { text: "datatype()", correct: false },
        { text: "type()", correct: true },
        { text: "id()", correct: false },
        { text: "var()", correct: false }
      ]
    },
    {
      question: "What is the output of type([])?",
      answers: [
        { text: "<class 'tuple'>", correct: false },
        { text: "<class 'list'>", correct: true },
        { text: "<class 'dict'>", correct: false },
        { text: "<class 'set'>", correct: false }
      ]
    },
    {
      question: "What is the output of type({})?",
      answers: [
        { text: "<class 'dict'>", correct: true },
        { text: "<class 'set'>", correct: false },
        { text: "<class 'tuple'>", correct: false },
        { text: "<class 'list'>", correct: false }
      ]
    },
    {
      question: "Which one is a floating point literal?",
      answers: [
        { text: "5", correct: false },
        { text: "5.0", correct: true },
        { text: "'5'", correct: false },
        { text: "True", correct: false }
      ]
    },
    {
      question: "Which type of data is returned by open('file.txt')?",
      answers: [
        { text: "string", correct: false },
        { text: "file object", correct: true },
        { text: "bytes", correct: false },
        { text: "tuple", correct: false }
      ]
    },
    {
      question: "Which of these is a mapping data type?",
      answers: [
        { text: "list", correct: false },
        { text: "tuple", correct: false },
        { text: "dict", correct: true },
        { text: "set", correct: false }
      ]
    },
    {
      question: "What is the default return type of divmod(7,2)?",
      answers: [
        { text: "tuple", correct: true },
        { text: "list", correct: false },
        { text: "dict", correct: false },
        { text: "int", correct: false }
      ]
    },
    {
      question: "What is the data type of frozenset([1,2,3])?",
      answers: [
        { text: "set", correct: false },
        { text: "frozenset", correct: true },
        { text: "tuple", correct: false },
        { text: "dict", correct: false }
      ]
    },
    {
      question: "Which one is NOT a valid Python data type?",
      answers: [
        { text: "array", correct: true },
        { text: "tuple", correct: false },
        { text: "set", correct: false },
        { text: "dict", correct: false }
      ]
    },
    {
      question: "Which keyword is used to define a constant data type in Python?",
      answers: [
        { text: "const", correct: false },
        { text: "There is none", correct: true },
        { text: "let", correct: false },
        { text: "final", correct: false }
      ]
    },
    {
      question: "What is the type of 5 == 5?",
      answers: [
        { text: "int", correct: false },
        { text: "bool", correct: true },
        { text: "str", correct: false },
        { text: "float", correct: false }
      ]
    },
    {
      question: "Which function converts an object to string?",
      answers: [
        { text: "str()", correct: true },
        { text: "string()", correct: false },
        { text: "toString()", correct: false },
        { text: "chr()", correct: false }
      ]
    },
    {
      question: "What is the output of type((1))?",
      answers: [
        { text: "<class 'tuple'>", correct: false },
        { text: "<class 'int'>", correct: true },
        { text: "<class 'list'>", correct: false },
        { text: "<class 'dict'>", correct: false }
      ]
    },
    {
      question: "What is the type of ord('A')?",
      answers: [
        { text: "int", correct: true },
        { text: "str", correct: false },
        { text: "char", correct: false },
        { text: "bool", correct: false }
      ]
    },
    {
      question: "What is the output of chr(65)?",
      answers: [
        { text: "A", correct: true },
        { text: "65", correct: false },
        { text: "a", correct: false },
        { text: "Error", correct: false }
      ]
    },
    {
      question: "Which function converts integer to binary string?",
      answers: [
        { text: "bin()", correct: true },
        { text: "binary()", correct: false },
        { text: "hex()", correct: false },
        { text: "oct()", correct: false }
      ]
    },
    {
      question: "What is the type of hex(10)?",
      answers: [
        { text: "int", correct: false },
        { text: "str", correct: true },
        { text: "hex", correct: false },
        { text: "tuple", correct: false }
      ]
    },
    {
      question: "Which type of string is defined with a prefix 'f'?",
      answers: [
        { text: "formatted string literal", correct: true },
        { text: "function string", correct: false },
        { text: "float string", correct: false },
        { text: "fast string", correct: false }
      ]
    },
    {
  question: "What is the output of type(3 + 4.5)?",
  answers: [
    { text: "<class 'int'>", correct: false },
    { text: "<class 'float'>", correct: true },
    { text: "<class 'complex'>", correct: false },
    { text: "<class 'str'>", correct: false }
  ]
}
],
functions: [
  {
    question: "Which keyword is used to define a function in Python?",
    answers: [
      { text: "func", correct: false },
      { text: "define", correct: false },
      { text: "def", correct: true },
      { text: "function", correct: false }
    ]
  },
  {
    question: "What is the default return value of a Python function if no return is specified?",
    answers: [
      { text: "0", correct: false },
      { text: "None", correct: true },
      { text: "False", correct: false },
      { text: "Empty string", correct: false }
    ]
  },
  {
    question: "Which symbol is used to start the body of a function in Python?",
    answers: [
      { text: "{", correct: false },
      { text: ":", correct: true },
      { text: "->", correct: false },
      { text: "()", correct: false }
    ]
  },
  {
    question: "What is a function that calls itself called?",
    answers: [
      { text: "Looping function", correct: false },
      { text: "Recursive function", correct: true },
      { text: "Generator function", correct: false },
      { text: "Lambda function", correct: false }
    ]
  },
  {
    question: "Which keyword is used to exit a function and return a value?",
    answers: [
      { text: "exit", correct: false },
      { text: "break", correct: false },
      { text: "return", correct: true },
      { text: "stop", correct: false }
    ]
  },
  {
    question: "What is the scope of variables created inside a function?",
    answers: [
      { text: "Global scope", correct: false },
      { text: "Local scope", correct: true },
      { text: "Class scope", correct: false },
      { text: "Universal scope", correct: false }
    ]
  },
  {
    question: "Which of the following is a valid function name?",
    answers: [
      { text: "123func", correct: false },
      { text: "my_func", correct: true },
      { text: "def func", correct: false },
      { text: "func-name", correct: false }
    ]
  },
  {
    question: "What is the purpose of the 'pass' statement inside a function?",
    answers: [
      { text: "Ends the function", correct: false },
      { text: "Does nothing", correct: true },
      { text: "Skips arguments", correct: false },
      { text: "Returns None", correct: false }
    ]
  },
  {
    question: "Which function returns the number of arguments a function takes?",
    answers: [
      { text: "len()", correct: false },
      { text: "__code__.co_argcount", correct: true },
      { text: "args()", correct: false },
      { text: "count()", correct: false }
    ]
  },
  {
    question: "Which of these defines an anonymous function in Python?",
    answers: [
      { text: "func", correct: false },
      { text: "lambda", correct: true },
      { text: "def", correct: false },
      { text: "anon", correct: false }
    ]
  },
  {
    question: "Which function is built into Python to get documentation of another function?",
    answers: [
      { text: "manual()", correct: false },
      { text: "help()", correct: true },
      { text: "doc()", correct: false },
      { text: "info()", correct: false }
    ]
  },
  {
    question: "Which function returns the type of object passed?",
    answers: [
      { text: "isinstance()", correct: false },
      { text: "typeof()", correct: false },
      { text: "type()", correct: true },
      { text: "object()", correct: false }
    ]
  },
  {
    question: "What happens if a function has multiple return statements?",
    answers: [
      { text: "All return values are combined", correct: false },
      { text: "Only the first executed return runs", correct: true },
      { text: "It causes a syntax error", correct: false },
      { text: "It stores all values in a list", correct: false }
    ]
  },
  {
    question: "Which function is used to calculate the absolute value?",
    answers: [
      { text: "abs()", correct: true },
      { text: "absolute()", correct: false },
      { text: "fabs()", correct: false },
      { text: "magnitude()", correct: false }
    ]
  },
  {
    question: "What is the keyword used for functions without parameters but with default values?",
    answers: [
      { text: "default", correct: false },
      { text: "optional", correct: false },
      { text: "def", correct: true },
      { text: "static", correct: false }
    ]
  },
  {
    question: "Which of the following is a higher-order function?",
    answers: [
      { text: "def simple()", correct: false },
      { text: "map()", correct: true },
      { text: "print()", correct: false },
      { text: "len()", correct: false }
    ]
  },
  {
    question: "What does *args allow you to do in a function?",
    answers: [
      { text: "Pass dictionary arguments", correct: false },
      { text: "Pass any number of positional arguments", correct: true },
      { text: "Pass no arguments", correct: false },
      { text: "Pass keyword-only arguments", correct: false }
    ]
  },
  {
    question: "What does **kwargs allow you to do in a function?",
    answers: [
      { text: "Pass a tuple of arguments", correct: false },
      { text: "Pass dictionary of keyword arguments", correct: true },
      { text: "Pass multiple lists", correct: false },
      { text: "Pass global variables", correct: false }
    ]
  },
  {
    question: "What is the output type of a function with no return statement?",
    answers: [
      { text: "bool", correct: false },
      { text: "NoneType", correct: true },
      { text: "int", correct: false },
      { text: "str", correct: false }
    ]
  },
  {
    question: "Which function converts an iterable into an iterator?",
    answers: [
      { text: "next()", correct: false },
      { text: "iter()", correct: true },
      { text: "gen()", correct: false },
      { text: "loop()", correct: false }
    ]
  },
  {
    question: "Which function retrieves the next item from an iterator?",
    answers: [
      { text: "iter()", correct: false },
      { text: "next()", correct: true },
      { text: "yield()", correct: false },
      { text: "step()", correct: false }
    ]
  },
  {
    question: "What is the keyword used to create a generator function?",
    answers: [
      { text: "return", correct: false },
      { text: "yield", correct: true },
      { text: "gen", correct: false },
      { text: "lambda", correct: false }
    ]
  },
  {
    question: "Which function returns a sorted version of a list without modifying the original?",
    answers: [
      { text: "sort()", correct: false },
      { text: "sorted()", correct: true },
      { text: "arrange()", correct: false },
      { text: "order()", correct: false }
    ]
  },
  {
    question: "Which built-in function returns the maximum of values?",
    answers: [
      { text: "max()", correct: true },
      { text: "largest()", correct: false },
      { text: "greater()", correct: false },
      { text: "maximum()", correct: false }
    ]
  },
  {
    question: "Which built-in function returns the minimum of values?",
    answers: [
      { text: "min()", correct: true },
      { text: "lowest()", correct: false },
      { text: "lesser()", correct: false },
      { text: "minimum()", correct: false }
    ]
  },
  {
    question: "Which built-in function calculates the length of an object?",
    answers: [
      { text: "size()", correct: false },
      { text: "len()", correct: true },
      { text: "count()", correct: false },
      { text: "length()", correct: false }
    ]
  },
  {
    question: "Which built-in function is used to calculate power?",
    answers: [
      { text: "pow()", correct: true },
      { text: "power()", correct: false },
      { text: "exp()", correct: false },
      { text: "math.pow()", correct: false }
    ]
  },
  {
    question: "Which keyword is used to specify default parameter values in a function?",
    answers: [
      { text: "default", correct: false },
      { text: "init", correct: false },
      { text: "=", correct: true },
      { text: "const", correct: false }
    ]
  },
  {
    question: "What will print(type(lambda x: x+1)) output?",
    answers: [
      { text: "<class 'function'>", correct: true },
      { text: "<class 'lambda'>", correct: false },
      { text: "<class 'method'>", correct: false },
      { text: "<class 'object'>", correct: false }
    ]
  },
  {
    question: "What is the keyword for annotating return types in functions?",
    answers: [
      { text: "returns", correct: false },
      { text: "->", correct: true },
      { text: ":", correct: false },
      { text: "as", correct: false }
    ]
  },
  {
    question: "Which built-in function returns the sum of items in an iterable?",
    answers: [
      { text: "add()", correct: false },
      { text: "total()", correct: false },
      { text: "sum()", correct: true },
      { text: "count()", correct: false }
    ]
  },
  {
    question: "Which function is used to apply another function to all elements of an iterable?",
    answers: [
      { text: "map()", correct: true },
      { text: "apply()", correct: false },
      { text: "forEach()", correct: false },
      { text: "iterate()", correct: false }
    ]
  },
  {
    question: "Which function filters elements of an iterable based on a condition?",
    answers: [
      { text: "filter()", correct: true },
      { text: "map()", correct: false },
      { text: "select()", correct: false },
      { text: "reduce()", correct: false }
    ]
  },
  {
    question: "Which module provides the reduce() function in Python 3?",
    answers: [
      { text: "functools", correct: true },
      { text: "itertools", correct: false },
      { text: "operator", correct: false },
      { text: "collections", correct: false }
    ]
  },
  {
    question: "Which function returns all attributes and methods of an object?",
    answers: [
      { text: "help()", correct: false },
      { text: "dir()", correct: true },
      { text: "vars()", correct: false },
      { text: "methods()", correct: false }
    ]
  },
  {
    question: "Which built-in function checks if an object is callable?",
    answers: [
      { text: "isfunc()", correct: false },
      { text: "callable()", correct: true },
      { text: "isfunction()", correct: false },
      { text: "function()", correct: false }
    ]
  },
  {
    question: "Which function gives the memory address of an object?",
    answers: [
      { text: "address()", correct: false },
      { text: "id()", correct: true },
      { text: "location()", correct: false },
      { text: "ptr()", correct: false }
    ]
  },
  {
    question: "Which decorator is used to create static methods?",
    answers: [
      { text: "@staticmethod", correct: true },
      { text: "@classmethod", correct: false },
      { text: "@property", correct: false },
      { text: "@function", correct: false }
    ]
  },
  {
    question: "Which decorator is used to create class methods?",
    answers: [
      { text: "@classmethod", correct: true },
      { text: "@staticmethod", correct: false },
      { text: "@property", correct: false },
      { text: "@class", correct: false }
    ]
  },
  {
    question: "Which decorator is used to define getter methods?",
    answers: [
      { text: "@get", correct: false },
      { text: "@property", correct: true },
      { text: "@classmethod", correct: false },
      { text: "@staticmethod", correct: false }
    ]
  },
  {
    question: "What is a closure in Python?",
    answers: [
      { text: "A function defined inside another function accessing outer variables", correct: true },
      { text: "A global variable", correct: false },
      { text: "A built-in function", correct: false },
      { text: "A generator", correct: false }
    ]
  },
  {
    question: "Which keyword is used to access outer scope variables in nested functions?",
    answers: [
      { text: "nonlocal", correct: true },
      { text: "global", correct: false },
      { text: "outer", correct: false },
      { text: "static", correct: false }
    ]
  },
  {
    question: "Which type of arguments must appear after positional arguments?",
    answers: [
      { text: "Default arguments", correct: true },
      { text: "Required arguments", correct: false },
      { text: "Global arguments", correct: false },
      { text: "Static arguments", correct: false }
    ]
  },
  {
    question: "Which of these will raise an error in function definition?",
    answers: [
      { text: "def f(x, y=2): return x+y", correct: false },
      { text: "def f(x=1, y): return x+y", correct: true },
      { text: "def f(*args): return args", correct: false },
      { text: "def f(**kwargs): return kwargs", correct: false }
    ]
  },
  {
    question: "Which special method is called when a function is used with parentheses?",
    answers: [
      { text: "__run__", correct: false },
      { text: "__call__", correct: true },
      { text: "__exec__", correct: false },
      { text: "__invoke__", correct: false }
    ]
  },
  {
    question: "Which keyword allows using a global variable inside a function?",
    answers: [
      { text: "global", correct: true },
      { text: "nonlocal", correct: false },
      { text: "static", correct: false },
      { text: "scope", correct: false }
    ]
  },
    {
    question: "Which built-in function executes a string as Python code?",
    answers: [
      { text: "run()", correct: false },
      { text: "exec()", correct: true },
      { text: "eval()", correct: false },
      { text: "compile()", correct: false }
    ]
  },
  {
    question: "What does the eval() function do?",
    answers: [
      { text: "Compiles Python files", correct: false },
      { text: "Executes a string expression", correct: true },
      { text: "Runs shell commands", correct: false },
      { text: "Creates a function", correct: false }
    ]
  },
  {
    question: "Which special method makes an object behave like a function?",
    answers: [
      { text: "__init__", correct: false },
      { text: "__call__", correct: true },
      { text: "__str__", correct: false },
      { text: "__func__", correct: false }
    ]
  },
  {
    question: "Which function is used to get the documentation string of another function?",
    answers: [
      { text: "info()", correct: false },
      { text: "doc()", correct: false },
      { text: "help()", correct: false },
      { text: "__doc__", correct: true }
    ]
  }
],
conditions: [
  {
    question: "Which keyword is used for decision making in Python?",
    answers: [
      { text: "if", correct: true },
      { text: "switch", correct: false },
      { text: "case", correct: false },
      { text: "for", correct: false }
    ]
  },
  {
    question: "What is the output of: if 5 > 3: print('Yes')?",
    answers: [
      { text: "Yes", correct: true },
      { text: "No", correct: false },
      { text: "Error", correct: false },
      { text: "None", correct: false }
    ]
  },
  {
    question: "What is the correct syntax for an else block?",
    answers: [
      { text: "else:", correct: true },
      { text: "else()", correct: false },
      { text: "otherwise:", correct: false },
      { text: "end:", correct: false }
    ]
  },
  {
    question: "Which statement checks multiple conditions in sequence?",
    answers: [
      { text: "elif", correct: true },
      { text: "else if", correct: false },
      { text: "elseif", correct: false },
      { text: "switch", correct: false }
    ]
  },
  {
    question: "What will `if 0:` do?",
    answers: [
      { text: "Execute block", correct: false },
      { text: "Skip block", correct: true },
      { text: "Raise error", correct: false },
      { text: "Print 0", correct: false }
    ]
  },
  {
    question: "Which evaluates to True?",
    answers: [
      { text: "if '':", correct: false },
      { text: "if []:", correct: false },
      { text: "if 'Hello':", correct: true },
      { text: "if 0:", correct: false }
    ]
  },
  {
    question: "What is the output of: if 10 == 10: print('Equal')?",
    answers: [
      { text: "Equal", correct: true },
      { text: "Error", correct: false },
      { text: "10", correct: false },
      { text: "No output", correct: false }
    ]
  },
  {
    question: "Which operator is used for logical AND in Python?",
    answers: [
      { text: "&&", correct: false },
      { text: "and", correct: true },
      { text: "&", correct: false },
      { text: "AND", correct: false }
    ]
  },
  {
    question: "Which operator is used for logical OR?",
    answers: [
      { text: "||", correct: false },
      { text: "or", correct: true },
      { text: "|", correct: false },
      { text: "OR", correct: false }
    ]
  },
  {
    question: "What is the result of: if not False: print('True')?",
    answers: [
      { text: "True", correct: true },
      { text: "False", correct: false },
      { text: "Error", correct: false },
      { text: "None", correct: false }
    ]
  },

  // ---- More Questions ----
  {
    question: "Which conditional executes only if all conditions are false?",
    answers: [
      { text: "if", correct: false },
      { text: "elif", correct: false },
      { text: "else", correct: true },
      { text: "switch", correct: false }
    ]
  },
  {
    question: "What is the output of: if 3 != 4: print('Yes')?",
    answers: [
      { text: "Yes", correct: true },
      { text: "No", correct: false },
      { text: "Error", correct: false },
      { text: "None", correct: false }
    ]
  },
  {
    question: "Which keyword is new in Python 3.10 for conditional branching?",
    answers: [
      { text: "match", correct: true },
      { text: "switch", correct: false },
      { text: "case", correct: false },
      { text: "goto", correct: false }
    ]
  },
  {
    question: "What will `if True and False:` evaluate to?",
    answers: [
      { text: "True", correct: false },
      { text: "False", correct: true },
      { text: "Error", correct: false },
      { text: "None", correct: false }
    ]
  },
  {
    question: "What will `if True or False:` evaluate to?",
    answers: [
      { text: "True", correct: true },
      { text: "False", correct: false },
      { text: "Error", correct: false },
      { text: "None", correct: false }
    ]
  },
  {
    question: "What is the output: if 5 in [1,2,3,4,5]: print('Found')?",
    answers: [
      { text: "Found", correct: true },
      { text: "Error", correct: false },
      { text: "None", correct: false },
      { text: "False", correct: false }
    ]
  },
  {
    question: "Which statement does nothing when executed?",
    answers: [
      { text: "skip", correct: false },
      { text: "pass", correct: true },
      { text: "continue", correct: false },
      { text: "end", correct: false }
    ]
  },
  {
    question: "What is the output: if 'a' in 'cat': print('Yes')?",
    answers: [
      { text: "Yes", correct: true },
      { text: "No", correct: false },
      { text: "Error", correct: false },
      { text: "None", correct: false }
    ]
  },
  {
    question: "What does `elif` stand for?",
    answers: [
      { text: "Else If", correct: true },
      { text: "Else Loop", correct: false },
      { text: "Else Inline", correct: false },
      { text: "End Line", correct: false }
    ]
  },
  {
    question: "What is the output: if 10 > 20: print('A'); else: print('B')?",
    answers: [
      { text: "A", correct: false },
      { text: "B", correct: true },
      { text: "Error", correct: false },
      { text: "None", correct: false }
    ]
  },
{
  question: "Which operator is used for equality check in Python?",
  answers: [
    { text: "=", correct: false },
    { text: "==", correct: true },
    { text: "===", correct: false },
    { text: "equals", correct: false }
  ]
},
{
  question: "Which operator is used to check inequality?",
  answers: [
    { text: "!=", correct: true },
    { text: "<>", correct: false },
    { text: "!==", correct: false },
    { text: "not", correct: false }
  ]
},
{
  question: "What is the output of: if None: print('Yes')?",
  answers: [
    { text: "Yes", correct: false },
    { text: "Nothing", correct: true },
    { text: "Error", correct: false },
    { text: "None", correct: false }
  ]
},
{
  question: "Which of these values evaluates to False in conditionals?",
  answers: [
    { text: "0", correct: true },
    { text: "1", correct: false },
    { text: "'Hello'", correct: false },
    { text: "[1]", correct: false }
  ]
},
{
  question: "What is the output of: if []: print('Yes') else: print('No')?",
  answers: [
    { text: "Yes", correct: false },
    { text: "No", correct: true },
    { text: "Error", correct: false },
    { text: "[]", correct: false }
  ]
},
{
  question: "What keyword is used to test multiple patterns in Python 3.10+?",
  answers: [
    { text: "match", correct: true },
    { text: "case", correct: false },
    { text: "elif", correct: false },
    { text: "switch", correct: false }
  ]
},
{
  question: "What is the output: if 5>2: print('Yes') else: print('No')?",
  answers: [
    { text: "Yes", correct: true },
    { text: "No", correct: false },
    { text: "Error", correct: false },
    { text: "None", correct: false }
  ]
},
{
  question: "Which operator checks if two variables point to same object?",
  answers: [
    { text: "==", correct: false },
    { text: "is", correct: true },
    { text: "equals", correct: false },
    { text: "===", correct: false }
  ]
},
{
  question: "What will `if 3 in (1,2,3): print('Yes')` output?",
  answers: [
    { text: "Yes", correct: true },
    { text: "No", correct: false },
    { text: "Error", correct: false },
    { text: "None", correct: false }
  ]
},
{
  question: "Which of the following is invalid syntax?",
  answers: [
    { text: "if True: pass", correct: false },
    { text: "if (True): pass", correct: false },
    { text: "if True then: pass", correct: true },
    { text: "if not False: pass", correct: false }
  ]
},
{
  question: "What is the output of: if 'abc' == 'ABC': print('Yes') else: print('No')?",
  answers: [
    { text: "Yes", correct: false },
    { text: "No", correct: true },
    { text: "Error", correct: false },
    { text: "None", correct: false }
  ]
},
{
  question: "Which statement is correct?",
  answers: [
    { text: "if x = 5:", correct: false },
    { text: "if x == 5:", correct: true },
    { text: "if (x = 5):", correct: false },
    { text: "if equal(x,5):", correct: false }
  ]
},
{
  question: "What is the output: if bool('False'): print('Yes')?",
  answers: [
    { text: "Yes", correct: true },
    { text: "No", correct: false },
    { text: "Error", correct: false },
    { text: "None", correct: false }
  ]
},
{
  question: "Which keyword is used with match-case?",
  answers: [
    { text: "case", correct: true },
    { text: "elif", correct: false },
    { text: "switch", correct: false },
    { text: "else", correct: false }
  ]
},
{
  question: "What is the output: x=5; if x>10: print('A') elif x>2: print('B') else: print('C')?",
  answers: [
    { text: "A", correct: false },
    { text: "B", correct: true },
    { text: "C", correct: false },
    { text: "Error", correct: false }
  ]
},
{
  question: "Which of these is valid conditional expression?",
  answers: [
    { text: "x=5 if y>2 else 10", correct: true },
    { text: "if y>2 then x=5 else 10", correct: false },
    { text: "x==5 if y>2 else 10", correct: false },
    { text: "cond?x=5:y=10", correct: false }
  ]
},
{
  question: "What does 'not' operator do?",
  answers: [
    { text: "Negates condition", correct: true },
    { text: "Repeats condition", correct: false },
    { text: "Skips condition", correct: false },
    { text: "Ends condition", correct: false }
  ]
},
{
  question: "What is the output of: if all([True,1,'a']): print('Yes')?",
  answers: [
    { text: "Yes", correct: true },
    { text: "No", correct: false },
    { text: "Error", correct: false },
    { text: "None", correct: false }
  ]
},
{
  question: "What is the output of: if any([0,'',False]): print('Yes') else: print('No')?",
  answers: [
    { text: "Yes", correct: false },
    { text: "No", correct: true },
    { text: "Error", correct: false },
    { text: "None", correct: false }
  ]
},
{
  question: "Which function converts value into boolean explicitly?",
  answers: [
    { text: "bool()", correct: true },
    { text: "boolean()", correct: false },
    { text: "toBool()", correct: false },
    { text: "boolify()", correct: false }
  ]
},
{
  question: "What is the output: if 5>2 and 3<1: print('Yes') else: print('No')?",
  answers: [
    { text: "Yes", correct: false },
    { text: "No", correct: true },
    { text: "Error", correct: false },
    { text: "None", correct: false }
  ]
},
{
  question: "Which of these keywords can be paired with if?",
  answers: [
    { text: "elif, else", correct: true },
    { text: "switch, case", correct: false },
    { text: "loop, continue", correct: false },
    { text: "break, pass", correct: false }
  ]
},
{
  question: "Which one is correct match-case syntax?",
  answers: [
    { text: "match x: case 1: pass", correct: true },
    { text: "switch(x): case 1: pass", correct: false },
    { text: "match(x) { case 1: }", correct: false },
    { text: "if match x:", correct: false }
  ]
},
{
  question: "What is the output: x=0; if not x: print('Yes')?",
  answers: [
    { text: "Yes", correct: true },
    { text: "No", correct: false },
    { text: "Error", correct: false },
    { text: "None", correct: false }
  ]
},
{
  question: "Which keyword ends all unmatched conditions?",
  answers: [
    { text: "else", correct: true },
    { text: "finally", correct: false },
    { text: "default", correct: false },
    { text: "end", correct: false }
  ]
},
{
  question: "What is the output: if 1 and 0: print('Yes') else: print('No')?",
  answers: [
    { text: "Yes", correct: false },
    { text: "No", correct: true },
    { text: "Error", correct: false },
    { text: "None", correct: false }
  ]
},
{
  question: "Which is correct about 'if' statement?",
  answers: [
    { text: "It executes only if condition is True", correct: true },
    { text: "It executes only if condition is False", correct: false },
    { text: "It always executes", correct: false },
    { text: "It raises an exception", correct: false }
  ]
},
{
  question: "What is the result of: if 2<5<10: print('Yes')?",
  answers: [
    { text: "Yes", correct: true },
    { text: "No", correct: false },
    { text: "Error", correct: false },
    { text: "None", correct: false }
  ]
},
{
  question: "Which of these is invalid?",
  answers: [
    { text: "if x>5: pass", correct: false },
    { text: "if True: pass", correct: false },
    { text: "if: x>5", correct: true },
    { text: "if (x>5): pass", correct: false }
  ]
},
{
  question: "What does the following return: bool(0) or bool('')?",
  answers: [
    { text: "True", correct: false },
    { text: "False", correct: true },
    { text: "Error", correct: false },
    { text: "None", correct: false }
  ]
},
{
  question: "Which statement executes when all if and elif conditions fail?",
  answers: [
    { text: "else", correct: true },
    { text: "default", correct: false },
    { text: "case", correct: false },
    { text: "pass", correct: false }
  ]
},
{
  question: "Which symbol is used for 'not equal' in Python?",
  answers: [
    { text: "!=", correct: true },
    { text: "<>", correct: false },
    { text: "!==", correct: false },
    { text: "not=", correct: false }
  ]
},
{
  question: "What will happen if no block is executed in if-elif-else?",
  answers: [
    { text: "Nothing happens", correct: true },
    { text: "Error occurs", correct: false },
    { text: "Code restarts", correct: false },
    { text: "Loop starts", correct: false }
  ]
},
{
  question: "Which statement is valid?",
  answers: [
    { text: "if x>0: print('Positive')", correct: true },
    { text: "if x>0 print('Positive')", correct: false },
    { text: "if x>0 then: print('Positive')", correct: false },
    { text: "if (x>0) { print('Positive') }", correct: false }
  ]
},
{
  question: "What is the result of: if 10 and not 0: print('Yes')?",
  answers: [
    { text: "Yes", correct: true },
    { text: "No", correct: false },
    { text: "Error", correct: false },
    { text: "None", correct: false }
  ]
},
{
  question: "Which keyword can replace switch in Python?",
  answers: [
    { text: "match", correct: true },
    { text: "case", correct: false },
    { text: "elif", correct: false },
    { text: "goto", correct: false }
  ]
},
{
  question: "What is the output of: if ' ' (space): print('Yes')?",
  answers: [
    { text: "Yes", correct: true },
    { text: "No", correct: false },
    { text: "Error", correct: false },
    { text: "None", correct: false }
  ]
}
],
lists: [
  {
    question: "Which of the following is a valid way to create a list in Python?",
    answers: [
      { text: "list = {}", correct: false },
      { text: "list = []", correct: true },
      { text: "list = ()", correct: false },
      { text: "list = //", correct: false }
    ]
  },
  {
    question: "Which function gives the number of elements in a list?",
    answers: [
      { text: "count()", correct: false },
      { text: "len()", correct: true },
      { text: "size()", correct: false },
      { text: "length()", correct: false }
    ]
  },
  {
    question: "What will be the result of [1,2,3] + [4,5]?",
    answers: [
      { text: "[1,2,3,4,5]", correct: true },
      { text: "[5,7,8]", correct: false },
      { text: "Error", correct: false },
      { text: "[[1,2,3],[4,5]]", correct: false }
    ]
  },
  {
    question: "What is the index of the first element in a Python list?",
    answers: [
      { text: "1", correct: false },
      { text: "0", correct: true },
      { text: "-1", correct: false },
      { text: "Depends on Python version", correct: false }
    ]
  },
  {
    question: "What will be the result of list(range(3))?",
    answers: [
      { text: "[0,1,2]", correct: true },
      { text: "[1,2,3]", correct: false },
      { text: "[0,1,2,3]", correct: false },
      { text: "Error", correct: false }
    ]
  },
  {
    question: "Which operator is used to repeat elements of a list?",
    answers: [
      { text: "+", correct: false },
      { text: "-", correct: false },
      { text: "*", correct: true },
      { text: "/", correct: false }
    ]
  },
  {
    question: "What will be the output of [10,20,30][1]?",
    answers: [
      { text: "10", correct: false },
      { text: "20", correct: true },
      { text: "30", correct: false },
      { text: "IndexError", correct: false }
    ]
  },
  {
    question: "Which method adds a single element to the end of a list?",
    answers: [
      { text: "append()", correct: true },
      { text: "extend()", correct: false },
      { text: "insert()", correct: false },
      { text: "add()", correct: false }
    ]
  },
  {
    question: "Which method is used to add multiple elements to a list?",
    answers: [
      { text: "append()", correct: false },
      { text: "insert()", correct: false },
      { text: "extend()", correct: true },
      { text: "add()", correct: false }
    ]
  },
  {
    question: "Which method inserts an element at a specific index?",
    answers: [
      { text: "append()", correct: false },
      { text: "insert()", correct: true },
      { text: "extend()", correct: false },
      { text: "add()", correct: false }
    ]
  },
  {
    question: "Which method removes the first occurrence of a value?",
    answers: [
      { text: "delete()", correct: false },
      { text: "remove()", correct: true },
      { text: "pop()", correct: false },
      { text: "discard()", correct: false }
    ]
  },
  {
    question: "Which method removes an element by index?",
    answers: [
      { text: "delete()", correct: false },
      { text: "remove()", correct: false },
      { text: "pop()", correct: true },
      { text: "discard()", correct: false }
    ]
  },
  {
    question: "What will be the result of [1,2,3].pop(0)?",
    answers: [
      { text: "1", correct: true },
      { text: "2", correct: false },
      { text: "[2,3]", correct: false },
      { text: "Error", correct: false }
    ]
  },
  {
    question: "Which method clears all elements from a list?",
    answers: [
      { text: "delete()", correct: false },
      { text: "clear()", correct: true },
      { text: "remove()", correct: false },
      { text: "reset()", correct: false }
    ]
  },
  {
    question: "What will be the output of [1,2,3] * 2?",
    answers: [
      { text: "[1,2,3,1,2,3]", correct: true },
      { text: "[2,4,6]", correct: false },
      { text: "[[1,2,3],[1,2,3]]", correct: false },
      { text: "Error", correct: false }
    ]
  },
  {
    question: "Which method reverses a list in place?",
    answers: [
      { text: "reverse()", correct: true },
      { text: "reversed()", correct: false },
      { text: "sort()", correct: false },
      { text: "invert()", correct: false }
    ]
  },
  {
    question: "Which function returns a reversed iterator?",
    answers: [
      { text: "reverse()", correct: false },
      { text: "reversed()", correct: true },
      { text: "invert()", correct: false },
      { text: "rev()", correct: false }
    ]
  },
  {
    question: "Which method sorts a list in ascending order?",
    answers: [
      { text: "sort()", correct: true },
      { text: "sorted()", correct: false },
      { text: "arrange()", correct: false },
      { text: "order()", correct: false }
    ]
  },
  {
    question: "Which function returns a sorted copy of a list?",
    answers: [
      { text: "sort()", correct: false },
      { text: "sorted()", correct: true },
      { text: "order()", correct: false },
      { text: "arrange()", correct: false }
    ]
  },
  {
    question: "Which method counts the occurrences of a value?",
    answers: [
      { text: "count()", correct: true },
      { text: "len()", correct: false },
      { text: "find()", correct: false },
      { text: "index()", correct: false }
    ]
  },
  {
    question: "Which method returns the index of the first occurrence of a value?",
    answers: [
      { text: "find()", correct: false },
      { text: "index()", correct: true },
      { text: "search()", correct: false },
      { text: "position()", correct: false }
    ]
  },
  {
    question: "Which operator checks if a value exists in a list?",
    answers: [
      { text: "exists", correct: false },
      { text: "in", correct: true },
      { text: "has", correct: false },
      { text: "contains", correct: false }
    ]
  },
  {
    question: "What will be the result of [1,2,3][-1]?",
    answers: [
      { text: "3", correct: true },
      { text: "1", correct: false },
      { text: "Error", correct: false },
      { text: "2", correct: false }
    ]
  },
  {
    question: "What will be the result of [1,2,3][-2]?",
    answers: [
      { text: "2", correct: true },
      { text: "3", correct: false },
      { text: "1", correct: false },
      { text: "Error", correct: false }
    ]
  },
  {
    question: "Which function creates a list from an iterable?",
    answers: [
      { text: "iter()", correct: false },
      { text: "list()", correct: true },
      { text: "tuple()", correct: false },
      { text: "array()", correct: false }
    ]
  },
  {
    question: "Which slicing gives the first three elements of a list?",
    answers: [
      { text: "list[:3]", correct: true },
      { text: "list[3:]", correct: false },
      { text: "list[0:2]", correct: false },
      { text: "list[-3:]", correct: false }
    ]
  },
  {
    question: "What will be the result of [1,2,3][::-1]?",
    answers: [
      { text: "[3,2,1]", correct: true },
      { text: "[1,2,3]", correct: false },
      { text: "Error", correct: false },
      { text: "[2,1]", correct: false }
    ]
  },
  {
    question: "Which method copies all elements of a list?",
    answers: [
      { text: "copy()", correct: true },
      { text: "clone()", correct: false },
      { text: "duplicate()", correct: false },
      { text: "replicate()", correct: false }
    ]
  },
  {
    question: "What does list comprehension return?",
    answers: [
      { text: "Set", correct: false },
      { text: "List", correct: true },
      { text: "Dictionary", correct: false },
      { text: "Tuple", correct: false }
    ]
  },
  {
    question: "Which syntax creates a list comprehension?",
    answers: [
      { text: "[x for x in range(5)]", correct: true },
      { text: "(x for x in range(5))", correct: false },
      { text: "{x for x in range(5)}", correct: false },
      { text: "list(x for x in range(5))", correct: false }
    ]
  },
  {
    question: "What will be the result of list('abc')?",
    answers: [
      { text: "['abc']", correct: false },
      { text: "['a','b','c']", correct: true },
      { text: "('a','b','c')", correct: false },
      { text: "{'a','b','c'}", correct: false }
    ]
  },
  {
    question: "Which function returns the largest element in a list?",
    answers: [
      { text: "max()", correct: true },
      { text: "largest()", correct: false },
      { text: "big()", correct: false },
      { text: "high()", correct: false }
    ]
  },
  {
    question: "Which function returns the smallest element in a list?",
    answers: [
      { text: "min()", correct: true },
      { text: "small()", correct: false },
      { text: "lowest()", correct: false },
      { text: "tiny()", correct: false }
    ]
  },
  {
    question: "What will be the result of [1,2,3].remove(4)?",
    answers: [
      { text: "Removes nothing", correct: false },
      { text: "Error", correct: true },
      { text: "[1,2,3]", correct: false },
      { text: "None", correct: false }
    ]
  },
  {
    question: "Which function returns the sum of numeric elements?",
    answers: [
      { text: "add()", correct: false },
      { text: "sum()", correct: true },
      { text: "total()", correct: false },
      { text: "count()", correct: false }
    ]
  },
  {
    question: "What does list(set([1,2,2,3])) return?",
    answers: [
      { text: "[1,2,3]", correct: true },
      { text: "[1,1,2,2,3]", correct: false },
      { text: "[[1,2],[2,3]]", correct: false },
      { text: "Error", correct: false }
    ]
  },
  {
    question: "Which keyword is used to delete a list?",
    answers: [
      { text: "remove", correct: false },
      { text: "delete", correct: false },
      { text: "del", correct: true },
      { text: "discard", correct: false }
    ]
  },
  {
    question: "Which of these supports negative indexing?",
    answers: [
      { text: "list", correct: true },
      { text: "dict", correct: false },
      { text: "set", correct: false },
      { text: "None of these", correct: false }
    ]
  },
  {
    question: "Which of the following methods modifies the original list?",
    answers: [
      { text: "sorted()", correct: false },
      { text: "sort()", correct: true },
      { text: "copy()", correct: false },
      { text: "reversed()", correct: false }
    ]
  },
  {
    question: "What will [][0] result in?",
    answers: [
      { text: "0", correct: false },
      { text: "None", correct: false },
      { text: "IndexError", correct: true },
      { text: "[]", correct: false }
    ]
  },
  {
    question: "What will be the result of [1,2,3][:10]?",
    answers: [
      { text: "[1,2,3]", correct: true },
      { text: "Error", correct: false },
      { text: "[1,2]", correct: false },
      { text: "None", correct: false }
    ]
  },
  {
    question: "Which method duplicates a list reference?",
    answers: [
      { text: "=", correct: true },
      { text: "copy()", correct: false },
      { text: "clone()", correct: false },
      { text: "duplicate()", correct: false }
    ]
  },
  {
    question: "Which type of data can a list hold?",
    answers: [
      { text: "Only integers", correct: false },
      { text: "Only strings", correct: false },
      { text: "Multiple data types", correct: true },
      { text: "Only floats", correct: false }
    ]
  },
  {
    question: "Which method adds all items from another list at once?",
    answers: [
      { text: "extend()", correct: true },
      { text: "append()", correct: false },
      { text: "insert()", correct: false },
      { text: "add()", correct: false }
    ]
  },
  {
    question: "What will [1,2] * 0 return?",
    answers: [
      { text: "[]", correct: true },
      { text: "[1,2]", correct: false },
      { text: "[0,0]", correct: false },
      { text: "Error", correct: false }
    ]
  },
    {
    question: "What will be the output of ['a','b','c'].index('b')?",
    answers: [
      { text: "0", correct: false },
      { text: "1", correct: true },
      { text: "2", correct: false },
      { text: "Error", correct: false }
    ]
  },
  {
    question: "Which of these methods can combine two lists into a single list?",
    answers: [
      { text: "merge()", correct: false },
      { text: "extend()", correct: true },
      { text: "concat()", correct: false },
      { text: "join()", correct: false }
    ]
  },
  {
    question: "What will happen if you do list1 = list2?",
    answers: [
      { text: "It creates a shallow copy", correct: false },
      { text: "Both refer to the same list", correct: true },
      { text: "It creates a deep copy", correct: false },
      { text: "It throws an error", correct: false }
    ]
  },
  {
    question: "Which module provides the deepcopy() function for lists?",
    answers: [
      { text: "collections", correct: false },
      { text: "copy", correct: true },
      { text: "itertools", correct: false },
      { text: "functools", correct: false }
    ]
  },
  {
    question: "Which of the following is the fastest way to iterate over a list?",
    answers: [
      { text: "Using a for loop", correct: true },
      { text: "Using a while loop", correct: false },
      { text: "Using recursion", correct: false },
      { text: "Using list comprehension", correct: false }
    ]
  }
],
tuples: [
  {
    question: "Which of these is the correct way to create a tuple?",
    answers: [
      { text: "t = [1,2,3]", correct: false },
      { text: "t = (1,2,3)", correct: true },
      { text: "t = {1,2,3}", correct: false },
      { text: "t = <1,2,3>", correct: false }
    ]
  },
  {
    question: "What is the output type of type((1,))?",
    answers: [
      { text: "int", correct: false },
      { text: "tuple", correct: true },
      { text: "list", correct: false },
      { text: "dict", correct: false }
    ]
  },
  {
    question: "Which of these represents an empty tuple?",
    answers: [
      { text: "()", correct: true },
      { text: "[]", correct: false },
      { text: "{}", correct: false },
      { text: "None", correct: false }
    ]
  },
  {
    question: "Which operator is used to access tuple elements?",
    answers: [
      { text: ".", correct: false },
      { text: "[]", correct: true },
      { text: "()", correct: false },
      { text: "{}", correct: false }
    ]
  },
  {
    question: "What will be the result of len((1,2,3))?",
    answers: [
      { text: "2", correct: false },
      { text: "3", correct: true },
      { text: "4", correct: false },
      { text: "Error", correct: false }
    ]
  },
  {
    question: "Which property makes tuples different from lists?",
    answers: [
      { text: "Tuples are ordered", correct: false },
      { text: "Tuples are immutable", correct: true },
      { text: "Tuples can contain duplicates", correct: false },
      { text: "Tuples support indexing", correct: false }
    ]
  },
  {
    question: "What will (1,2,3) + (4,5) return?",
    answers: [
      { text: "(1,2,3,4,5)", correct: true },
      { text: "(5,7,8)", correct: false },
      { text: "Error", correct: false },
      { text: "([1,2,3],[4,5])", correct: false }
    ]
  },
  {
    question: "What will (1,2) * 2 return?",
    answers: [
      { text: "(1,2,1,2)", correct: true },
      { text: "(2,4)", correct: false },
      { text: "Error", correct: false },
      { text: "(1,1,2,2)", correct: false }
    ]
  },
  {
    question: "What will (1,2,3)[-1] return?",
    answers: [
      { text: "3", correct: true },
      { text: "1", correct: false },
      { text: "2", correct: false },
      { text: "Error", correct: false }
    ]
  },
  {
    question: "Which function converts a list into a tuple?",
    answers: [
      { text: "tuple()", correct: true },
      { text: "list()", correct: false },
      { text: "set()", correct: false },
      { text: "dict()", correct: false }
    ]
  },
  {
    question: "Which function returns the maximum element of a tuple?",
    answers: [
      { text: "max()", correct: true },
      { text: "largest()", correct: false },
      { text: "big()", correct: false },
      { text: "sort()", correct: false }
    ]
  },
  {
    question: "Which function returns the minimum element of a tuple?",
    answers: [
      { text: "min()", correct: true },
      { text: "small()", correct: false },
      { text: "lowest()", correct: false },
      { text: "first()", correct: false }
    ]
  },
  {
    question: "What is the result of (1,2,3).index(2)?",
    answers: [
      { text: "1", correct: true },
      { text: "2", correct: false },
      { text: "0", correct: false },
      { text: "Error", correct: false }
    ]
  },
  {
    question: "What is the result of (1,2,2,3).count(2)?",
    answers: [
      { text: "2", correct: true },
      { text: "1", correct: false },
      { text: "3", correct: false },
      { text: "Error", correct: false }
    ]
  },
  {
    question: "Which of the following is NOT allowed on tuples?",
    answers: [
      { text: "Concatenation", correct: false },
      { text: "Repetition", correct: false },
      { text: "Element assignment", correct: true },
      { text: "Indexing", correct: false }
    ]
  },
  {
    question: "What will be the result of tuple('abc')?",
    answers: [
      { text: "('a','b','c')", correct: true },
      { text: "['a','b','c']", correct: false },
      { text: "{'a','b','c'}", correct: false },
      { text: "Error", correct: false }
    ]
  },
  {
    question: "Which of these tuples is valid?",
    answers: [
      { text: "(1,)", correct: true },
      { text: "(1)", correct: false },
      { text: "(,1)", correct: false },
      { text: "()", correct: false }
    ]
  },
  {
    question: "What is the output of (1,2,3)[:2]?",
    answers: [
      { text: "(1,2)", correct: true },
      { text: "(2,3)", correct: false },
      { text: "(1,3)", correct: false },
      { text: "Error", correct: false }
    ]
  },
  {
    question: "Which built-in function returns the length of a tuple?",
    answers: [
      { text: "count()", correct: false },
      { text: "size()", correct: false },
      { text: "len()", correct: true },
      { text: "length()", correct: false }
    ]
  },
  {
    question: "Which of the following can be elements of a tuple?",
    answers: [
      { text: "Only numbers", correct: false },
      { text: "Only strings", correct: false },
      { text: "Different data types", correct: true },
      { text: "Only lists", correct: false }
    ]
  },
  {
    question: "What will happen if you try to change a tuple element?",
    answers: [
      { text: "It changes successfully", correct: false },
      { text: "It raises TypeError", correct: true },
      { text: "It creates a copy", correct: false },
      { text: "It deletes the tuple", correct: false }
    ]
  },
  {
    question: "What is the result of ('a', 'b') * 2?",
    answers: [
      { text: "('a','b','a','b')", correct: true },
      { text: "('aa','bb')", correct: false },
      { text: "('a','a','b','b')", correct: false },
      { text: "Error", correct: false }
    ]
  },
  {
    question: "Which function can unpack a tuple into variables?",
    answers: [
      { text: "Unpack()", correct: false },
      { text: "Assignment", correct: true },
      { text: "split()", correct: false },
      { text: "tuple()", correct: false }
    ]
  },
  {
    question: "Which built-in function creates a tuple from an iterable?",
    answers: [
      { text: "list()", correct: false },
      { text: "tuple()", correct: true },
      { text: "set()", correct: false },
      { text: "dict()", correct: false }
    ]
  },
  {
    question: "Which method is NOT available in tuples?",
    answers: [
      { text: "count()", correct: false },
      { text: "index()", correct: false },
      { text: "append()", correct: true },
      { text: "len()", correct: false }
    ]
  },
  {
    question: "Which slicing gives the last element of a tuple?",
    answers: [
      { text: "t[-1]", correct: true },
      { text: "t[len(t)]", correct: false },
      { text: "t[1:]", correct: false },
      { text: "t[last]", correct: false }
    ]
  },
  {
    question: "Which operation is faster on tuples compared to lists?",
    answers: [
      { text: "Iteration", correct: true },
      { text: "Sorting", correct: false },
      { text: "Insertion", correct: false },
      { text: "Appending", correct: false }
    ]
  },
  {
    question: "What is the result of ('a',) * 3?",
    answers: [
      { text: "('a','a','a')", correct: true },
      { text: "('aaa')", correct: false },
      { text: "('a')", correct: false },
      { text: "Error", correct: false }
    ]
  },
  {
    question: "Can tuples contain mutable objects like lists?",
    answers: [
      { text: "No", correct: false },
      { text: "Yes", correct: true },
      { text: "Only numbers", correct: false },
      { text: "Only strings", correct: false }
    ]
  },
  {
    question: "What is the type of ()?",
    answers: [
      { text: "list", correct: false },
      { text: "tuple", correct: true },
      { text: "dict", correct: false },
      { text: "set", correct: false }
    ]
  },
  {
    question: "Which tuple is a singleton?",
    answers: [
      { text: "(1,)", correct: true },
      { text: "(1)", correct: false },
      { text: "()", correct: false },
      { text: "(1,2)", correct: false }
    ]
  },
  {
    question: "Which of these can be used as a dictionary key?",
    answers: [
      { text: "tuple", correct: true },
      { text: "list", correct: false },
      { text: "set", correct: false },
      { text: "dict", correct: false }
    ]
  },
  {
    question: "What will ('a','b','c')[1:3] return?",
    answers: [
      { text: "('b','c')", correct: true },
      { text: "('a','b')", correct: false },
      { text: "('a','c')", correct: false },
      { text: "Error", correct: false }
    ]
  },
  {
    question: "Which function combines elements into tuples?",
    answers: [
      { text: "combine()", correct: false },
      { text: "zip()", correct: true },
      { text: "merge()", correct: false },
      { text: "tuple()", correct: false }
    ]
  },
  {
    question: "What will be the result of tuple([1,2,3])?",
    answers: [
      { text: "(1,2,3)", correct: true },
      { text: "[1,2,3]", correct: false },
      { text: "{1,2,3}", correct: false },
      { text: "Error", correct: false }
    ]
  },
  {
    question: "Which built-in function checks if an object is a tuple?",
    answers: [
      { text: "istuple()", correct: false },
      { text: "type() or isinstance()", correct: true },
      { text: "islist()", correct: false },
      { text: "isiter()", correct: false }
    ]
  },
  {
    question: "What will happen if you try del t[0] on a tuple?",
    answers: [
      { text: "Deletes first element", correct: false },
      { text: "Raises TypeError", correct: true },
      { text: "Deletes entire tuple", correct: false },
      { text: "Sets element to None", correct: false }
    ]
  },
  {
    question: "Which built-in function returns the sum of numbers in a tuple?",
    answers: [
      { text: "sum()", correct: true },
      { text: "total()", correct: false },
      { text: "add()", correct: false },
      { text: "count()", correct: false }
    ]
  },
  {
    question: "What does ('a','b')*0 return?",
    answers: [
      { text: "()", correct: true },
      { text: "('a','b')", correct: false },
      { text: "None", correct: false },
      { text: "Error", correct: false }
    ]
  },
  {
    question: "What is returned by ('a','b','c')[::2]?",
    answers: [
      { text: "('a','c')", correct: true },
      { text: "('a','b')", correct: false },
      { text: "('b')", correct: false },
      { text: "Error", correct: false }
    ]
  },
  {
    question: "Which operation is not supported by tuples?",
    answers: [
      { text: "Indexing", correct: false },
      { text: "Iteration", correct: false },
      { text: "Item assignment", correct: true },
      { text: "Concatenation", correct: false }
    ]
  },
  {
    question: "What will be the result of tuple('')?",
    answers: [
      { text: "()", correct: true },
      { text: "None", correct: false },
      { text: "Error", correct: false },
      { text: "[]", correct: false }
    ]
  },
  {
    question: "What is the output of ('a','b','c')[-2]?",
    answers: [
      { text: "'b'", correct: true },
      { text: "'c'", correct: false },
      { text: "'a'", correct: false },
      { text: "Error", correct: false }
    ]
  },
  {
    question: "Which of these can create a tuple from a generator?",
    answers: [
      { text: "tuple()", correct: true },
      { text: "list()", correct: false },
      { text: "set()", correct: false },
      { text: "dict()", correct: false }
    ]
  },
    {
    question: "Which of these tuples is nested?",
    answers: [
      { text: "(1,(2,3))", correct: true },
      { text: "(1,2,3)", correct: false },
      { text: "(1,)", correct: false },
      { text: "()", correct: false }
    ]
  },
  {
    question: "What is the result of tuple(range(3))?",
    answers: [
      { text: "(0,1,2)", correct: true },
      { text: "(1,2,3)", correct: false },
      { text: "[0,1,2]", correct: false },
      { text: "Error", correct: false }
    ]
  },
  {
    question: "Can tuples be used as elements of a set?",
    answers: [
      { text: "Yes, if they contain only immutable elements", correct: true },
      { text: "No, never", correct: false },
      { text: "Yes, always", correct: false },
      { text: "Only empty tuples", correct: false }
    ]
  },
  {
    question: "What does ('a','b') + () return?",
    answers: [
      { text: "('a','b')", correct: true },
      { text: "()", correct: false },
      { text: "Error", correct: false },
      { text: "None", correct: false }
    ]
  },
  {
    question: "Which built-in function pairs indexes with tuple values?",
    answers: [
      { text: "zip()", correct: false },
      { text: "enumerate()", correct: true },
      { text: "dict()", correct: false },
      { text: "map()", correct: false }
    ]
  },
  {
    question: "What is the output of (1,2,3) == (1,2,3)?",
    answers: [
      { text: "True", correct: true },
      { text: "False", correct: false },
      { text: "Error", correct: false },
      { text: "None", correct: false }
    ]
  }
],
sets: [
  {
    question: "Which symbol is used to define a set in Python?",
    answers: [
      { text: "{}", correct: true },
      { text: "[]", correct: false },
      { text: "()", correct: false },
      { text: "<>", correct: false }
    ]
  },
  {
    question: "Which function is used to create an empty set?",
    answers: [
      { text: "{}", correct: false },
      { text: "set()", correct: true },
      { text: "emptyset()", correct: false },
      { text: "[]", correct: false }
    ]
  },
  {
    question: "Are sets ordered or unordered in Python?",
    answers: [
      { text: "Ordered", correct: false },
      { text: "Unordered", correct: true },
      { text: "Depends on Python version", correct: false },
      { text: "Always sorted", correct: false }
    ]
  },
  {
    question: "Can sets have duplicate values?",
    answers: [
      { text: "Yes", correct: false },
      { text: "No", correct: true },
      { text: "Sometimes", correct: false },
      { text: "Only numbers", correct: false }
    ]
  },
  {
    question: "What will be the result of {1,2,2,3}?",
    answers: [
      { text: "{1,2,2,3}", correct: false },
      { text: "{1,2,3}", correct: true },
      { text: "Error", correct: false },
      { text: "None", correct: false }
    ]
  },
  {
    question: "Which method adds an element to a set?",
    answers: [
      { text: "append()", correct: false },
      { text: "add()", correct: true },
      { text: "insert()", correct: false },
      { text: "push()", correct: false }
    ]
  },
  {
    question: "Which method removes a specific element from a set?",
    answers: [
      { text: "delete()", correct: false },
      { text: "remove()", correct: true },
      { text: "discard()", correct: false },
      { text: "pop()", correct: false }
    ]
  },
  {
    question: "Which method removes an element without raising an error if not found?",
    answers: [
      { text: "remove()", correct: false },
      { text: "discard()", correct: true },
      { text: "delete()", correct: false },
      { text: "pop()", correct: false }
    ]
  },
  {
    question: "Which method removes a random element from a set?",
    answers: [
      { text: "pop()", correct: true },
      { text: "remove()", correct: false },
      { text: "discard()", correct: false },
      { text: "delete()", correct: false }
    ]
  },
  {
    question: "How to clear all elements from a set?",
    answers: [
      { text: "empty()", correct: false },
      { text: "clear()", correct: true },
      { text: "removeAll()", correct: false },
      { text: "reset()", correct: false }
    ]
  },
  {
    question: "Which operator is used for union of two sets?",
    answers: [
      { text: "&", correct: false },
      { text: "|", correct: true },
      { text: "-", correct: false },
      { text: "^", correct: false }
    ]
  },
  {
    question: "Which operator is used for intersection of sets?",
    answers: [
      { text: "&", correct: true },
      { text: "|", correct: false },
      { text: "-", correct: false },
      { text: "^", correct: false }
    ]
  },
  {
    question: "Which operator is used for difference of sets?",
    answers: [
      { text: "&", correct: false },
      { text: "|", correct: false },
      { text: "-", correct: true },
      { text: "^", correct: false }
    ]
  },
  {
    question: "Which operator is used for symmetric difference?",
    answers: [
      { text: "&", correct: false },
      { text: "|", correct: false },
      { text: "-", correct: false },
      { text: "^", correct: true }
    ]
  },
  {
    question: "What will be the output: {1,2} | {2,3}?",
    answers: [
      { text: "{1,2}", correct: false },
      { text: "{1,2,3}", correct: true },
      { text: "{2}", correct: false },
      { text: "{1,3}", correct: false }
    ]
  },
  {
    question: "What is the output: {1,2} & {2,3}?",
    answers: [
      { text: "{1}", correct: false },
      { text: "{2}", correct: true },
      { text: "{1,2,3}", correct: false },
      { text: "{}", correct: false }
    ]
  },
  {
    question: "Can a set contain mutable objects like lists?",
    answers: [
      { text: "Yes", correct: false },
      { text: "No", correct: true },
      { text: "Sometimes", correct: false },
      { text: "Only empty lists", correct: false }
    ]
  },
  {
    question: "Can a set contain tuples?",
    answers: [
      { text: "Yes", correct: true },
      { text: "No", correct: false },
      { text: "Only empty tuples", correct: false },
      { text: "Only numeric tuples", correct: false }
    ]
  },
  {
    question: "What will be the result: set('abc')?",
    answers: [
      { text: "{'a','b','c'}", correct: true },
      { text: "['a','b','c']", correct: false },
      { text: "('a','b','c')", correct: false },
      { text: "Error", correct: false }
    ]
  },
  {
    question: "Which method checks if sets are disjoint?",
    answers: [
      { text: "isdisjoint()", correct: true },
      { text: "check()", correct: false },
      { text: "separate()", correct: false },
      { text: "distinct()", correct: false }
    ]
  },
  {
    question: "Which method checks if one set is subset of another?",
    answers: [
      { text: "subsetof()", correct: false },
      { text: "issubset()", correct: true },
      { text: "contains()", correct: false },
      { text: "in()", correct: false }
    ]
  },
  {
    question: "Which method checks if one set is superset of another?",
    answers: [
      { text: "issuperset()", correct: true },
      { text: "supersetof()", correct: false },
      { text: "contains()", correct: false },
      { text: "super()", correct: false }
    ]
  },
  {
    question: "What will {1,2,3}.issubset({1,2,3,4}) return?",
    answers: [
      { text: "True", correct: true },
      { text: "False", correct: false },
      { text: "Error", correct: false },
      { text: "None", correct: false }
    ]
  },
  {
    question: "What will {1,2,3,4}.issuperset({1,2}) return?",
    answers: [
      { text: "True", correct: true },
      { text: "False", correct: false },
      { text: "Error", correct: false },
      { text: "None", correct: false }
    ]
  },
  {
    question: "Which function returns number of items in a set?",
    answers: [
      { text: "size()", correct: false },
      { text: "count()", correct: false },
      { text: "len()", correct: true },
      { text: "length()", correct: false }
    ]
  },
  {
    question: "Sets are best used for?",
    answers: [
      { text: "Ordered collection", correct: false },
      { text: "Unique elements", correct: true },
      { text: "Indexing elements", correct: false },
      { text: "Storing duplicates", correct: false }
    ]
  },
  {
    question: "What is the output of: set([1,2,2,3])?",
    answers: [
      { text: "{1,2,3}", correct: true },
      { text: "[1,2,2,3]", correct: false },
      { text: "{1,2,2,3}", correct: false },
      { text: "(1,2,3)", correct: false }
    ]
  },
  {
    question: "What is the data type returned by set()?",
    answers: [
      { text: "list", correct: false },
      { text: "dict", correct: false },
      { text: "set", correct: true },
      { text: "tuple", correct: false }
    ]
  },
  {
    question: "Which method copies a set?",
    answers: [
      { text: "clone()", correct: false },
      { text: "copy()", correct: true },
      { text: "duplicate()", correct: false },
      { text: "replicate()", correct: false }
    ]
  },
  {
    question: "What will be the output of: {1,2} == {2,1}?",
    answers: [
      { text: "True", correct: true },
      { text: "False", correct: false },
      { text: "Error", correct: false },
      { text: "None", correct: false }
    ]
  },
  {
    question: "Can sets be nested inside another set?",
    answers: [
      { text: "Yes, always", correct: false },
      { text: "No, because sets are mutable", correct: true },
      { text: "Yes, only empty sets", correct: false },
      { text: "Only in Python 3+", correct: false }
    ]
  },
  {
    question: "Which collection type is most similar to sets?",
    answers: [
      { text: "list", correct: false },
      { text: "dict keys", correct: true },
      { text: "tuple", correct: false },
      { text: "string", correct: false }
    ]
  },
  {
    question: "Which of these is immutable set type?",
    answers: [
      { text: "set", correct: false },
      { text: "frozenset", correct: true },
      { text: "fixedset", correct: false },
      { text: "staticset", correct: false }
    ]
  },
  {
    question: "What is the output: type(frozenset([1,2]))?",
    answers: [
      { text: "<class 'set'>", correct: false },
      { text: "<class 'frozenset'>", correct: true },
      { text: "<class 'tuple'>", correct: false },
      { text: "<class 'list'>", correct: false }
    ]
  },
  {
    question: "Which method performs union of sets?",
    answers: [
      { text: "union()", correct: true },
      { text: "combine()", correct: false },
      { text: "merge()", correct: false },
      { text: "concat()", correct: false }
    ]
  },
  {
    question: "Which method performs intersection?",
    answers: [
      { text: "common()", correct: false },
      { text: "intersection()", correct: true },
      { text: "and()", correct: false },
      { text: "cross()", correct: false }
    ]
  },
  {
    question: "Which method performs difference?",
    answers: [
      { text: "minus()", correct: false },
      { text: "diff()", correct: false },
      { text: "difference()", correct: true },
      { text: "remove()", correct: false }
    ]
  },
  {
    question: "Which method performs symmetric difference?",
    answers: [
      { text: "xor()", correct: false },
      { text: "symdiff()", correct: false },
      { text: "symmetric_difference()", correct: true },
      { text: "sym()", correct: false }
    ]
  },
  {
    question: "What will len({1,2,3,3,4}) return?",
    answers: [
      { text: "5", correct: false },
      { text: "4", correct: true },
      { text: "3", correct: false },
      { text: "Error", correct: false }
    ]
  },
  {
    question: "What is the output of: {True,1,2}?",
    answers: [
      { text: "{True,1,2}", correct: false },
      { text: "{1,2}", correct: true },
      { text: "{True,2}", correct: false },
      { text: "{1,True,2}", correct: false }
    ]
  },
  {
    question: "Why {True, False} has length 2?",
    answers: [
      { text: "Because True and False are different values", correct: true },
      { text: "Because duplicates are removed", correct: false },
      { text: "Because bools cannot be sets", correct: false },
      { text: "Because they are strings", correct: false }
    ]
  },
  {
    question: "What will happen if we try to index a set?",
    answers: [
      { text: "Returns element", correct: false },
      { text: "Error", correct: true },
      { text: "Returns None", correct: false },
      { text: "Returns random element", correct: false }
    ]
  },
  {
    question: "Which loop can we use to iterate over a set?",
    answers: [
      { text: "while", correct: false },
      { text: "for", correct: true },
      { text: "foreach", correct: false },
      { text: "loop", correct: false }
    ]
  },
  {
    question: "What is the time complexity of checking membership in a set?",
    answers: [
      { text: "O(n)", correct: false },
      { text: "O(1)", correct: true },
      { text: "O(log n)", correct: false },
      { text: "O(n^2)", correct: false }
    ]
  },
  {
    question: "Can set elements be changed after insertion?",
    answers: [
      { text: "Yes", correct: false },
      { text: "No, sets only allow immutable elements", correct: true },
      { text: "Only numbers", correct: false },
      { text: "Only in Python 2", correct: false }
    ]
  },
  {
    question: "What is the result: {1,2}.union({2,3})?",
    answers: [
      { text: "{1,2,3}", correct: true },
      { text: "{2}", correct: false },
      { text: "{1,3}", correct: false },
      { text: "{1,2}", correct: false }
    ]
  },
  {
    question: "Which is faster for membership test: list or set?",
    answers: [
      { text: "list", correct: false },
      { text: "set", correct: true },
      { text: "Both equal", correct: false },
      { text: "Depends on data size", correct: false }
    ]
  },
  {
    question: "What will happen: {1,2}.add(3)?",
    answers: [
      { text: "{1,2,3}", correct: true },
      { text: "{1,2}", correct: false },
      { text: "Error", correct: false },
      { text: "None", correct: false }
    ]
  },
  {
  question: "What is the output of: {1,2,3}.union({3,4,5})?",
  answers: [
    { text: "{1, 2, 3, 4, 5}", correct: true },
    { text: "{3}", correct: false },
    { text: "{1, 2, 5}", correct: false },
    { text: "{4, 5}", correct: false }
  ]
},
{
  question: "What does {1,2,3}.isdisjoint({4,5,6}) return?",
  answers: [
    { text: "True", correct: true },
    { text: "False", correct: false },
    { text: "None", correct: false },
    { text: "Error", correct: false }
  ]
}
],
oop: [
  {
    question: "What does OOP stand for?",
    answers: [
      { text: "Object Oriented Programming", correct: true },
      { text: "Open Operational Processing", correct: false },
      { text: "Overloaded Operator Paradigm", correct: false },
      { text: "Output Oriented Program", correct: false }
    ]
  },
  {
    question: "Which of these is NOT a principle of OOP?",
    answers: [
      { text: "Encapsulation", correct: false },
      { text: "Polymorphism", correct: false },
      { text: "Abstraction", correct: false },
      { text: "Compilation", correct: true }
    ]
  },
  {
    question: "Which keyword is used to define a class in Python?",
    answers: [
      { text: "def", correct: false },
      { text: "class", correct: true },
      { text: "struct", correct: false },
      { text: "object", correct: false }
    ]
  },
  {
    question: "Which function is called automatically when an object is created?",
    answers: [
      { text: "__del__()", correct: false },
      { text: "__init__()", correct: true },
      { text: "__str__()", correct: false },
      { text: "__call__()", correct: false }
    ]
  },
  {
    question: "What does the 'self' parameter represent in a class method?",
    answers: [
      { text: "The class itself", correct: false },
      { text: "The object instance", correct: true },
      { text: "The superclass", correct: false },
      { text: "The module", correct: false }
    ]
  },
  {
    question: "Which operator is used to access object attributes?",
    answers: [
      { text: ".", correct: true },
      { text: "->", correct: false },
      { text: "::", correct: false },
      { text: ":", correct: false }
    ]
  },
  {
    question: "What is encapsulation in OOP?",
    answers: [
      { text: "Hiding the internal details of an object", correct: true },
      { text: "Creating multiple objects", correct: false },
      { text: "Using functions inside classes", correct: false },
      { text: "Overriding methods", correct: false }
    ]
  },
  {
    question: "Which keyword is used for inheritance in Python?",
    answers: [
      { text: "inherits", correct: false },
      { text: "base", correct: false },
      { text: "extends", correct: false },
      { text: "class Child(Parent)", correct: true }
    ]
  },
  {
    question: "Which OOP principle allows using the same function name with different forms?",
    answers: [
      { text: "Encapsulation", correct: false },
      { text: "Polymorphism", correct: true },
      { text: "Abstraction", correct: false },
      { text: "Inheritance", correct: false }
    ]
  },
  {
    question: "Which OOP principle focuses on showing only essential details?",
    answers: [
      { text: "Polymorphism", correct: false },
      { text: "Encapsulation", correct: false },
      { text: "Abstraction", correct: true },
      { text: "Inheritance", correct: false }
    ]
  },
  {
    question: "What will type(object) return in Python?",
    answers: [
      { text: "The base type of all classes", correct: true },
      { text: "None", correct: false },
      { text: "dict", correct: false },
      { text: "function", correct: false }
    ]
  },
  {
    question: "Which of the following creates an object?",
    answers: [
      { text: "obj = ClassName()", correct: true },
      { text: "obj = ClassName", correct: false },
      { text: "obj = class ClassName()", correct: false },
      { text: "obj = new ClassName()", correct: false }
    ]
  },
  {
    question: "What is method overriding?",
    answers: [
      { text: "Writing two methods with same name in same class", correct: false },
      { text: "Defining a method in child class with same name as parent class", correct: true },
      { text: "Defining multiple constructors", correct: false },
      { text: "Hiding data members", correct: false }
    ]
  },
  {
    question: "Which method returns a string representation of an object?",
    answers: [
      { text: "__init__()", correct: false },
      { text: "__str__()", correct: true },
      { text: "__repr__()", correct: false },
      { text: "__doc__()", correct: false }
    ]
  },
  {
    question: "Which method is called when an object is deleted?",
    answers: [
      { text: "__close__()", correct: false },
      { text: "__destroy__()", correct: false },
      { text: "__del__()", correct: true },
      { text: "__exit__()", correct: false }
    ]
  },
  {
    question: "Which type of variable is shared by all instances of a class?",
    answers: [
      { text: "Instance variable", correct: false },
      { text: "Class variable", correct: true },
      { text: "Local variable", correct: false },
      { text: "Global variable", correct: false }
    ]
  },
  {
    question: "Which function returns the class name of an object?",
    answers: [
      { text: "classname()", correct: false },
      { text: "type()", correct: true },
      { text: "id()", correct: false },
      { text: "classinfo()", correct: false }
    ]
  },
  {
    question: "Which decorator is used to define a static method?",
    answers: [
      { text: "@classmethod", correct: false },
      { text: "@staticmethod", correct: true },
      { text: "@abstractmethod", correct: false },
      { text: "@property", correct: false }
    ]
  },
  {
    question: "Which decorator is used to define a method that belongs to the class, not an instance?",
    answers: [
      { text: "@classmethod", correct: true },
      { text: "@staticmethod", correct: false },
      { text: "@property", correct: false },
      { text: "@abstractmethod", correct: false }
    ]
  },
  {
    question: "What is multiple inheritance?",
    answers: [
      { text: "A class inheriting from multiple classes", correct: true },
      { text: "Multiple classes inheriting from one class", correct: false },
      { text: "Classes sharing variables", correct: false },
      { text: "A class containing multiple methods", correct: false }
    ]
  },
  {
    question: "Which function checks if an object is an instance of a class?",
    answers: [
      { text: "issubclass()", correct: false },
      { text: "isinstance()", correct: true },
      { text: "type()", correct: false },
      { text: "classinfo()", correct: false }
    ]
  },
  {
    question: "Which function checks if a class is a subclass of another?",
    answers: [
      { text: "issubclass()", correct: true },
      { text: "isinstance()", correct: false },
      { text: "super()", correct: false },
      { text: "inherits()", correct: false }
    ]
  },
  {
    question: "Which built-in function is used to call a method from a parent class?",
    answers: [
      { text: "parent()", correct: false },
      { text: "super()", correct: true },
      { text: "base()", correct: false },
      { text: "this()", correct: false }
    ]
  },
  {
    question: "Which OOP principle is used when different classes have methods with the same name?",
    answers: [
      { text: "Abstraction", correct: false },
      { text: "Encapsulation", correct: false },
      { text: "Polymorphism", correct: true },
      { text: "Inheritance", correct: false }
    ]
  },
  {
    question: "Which magic method overloads the '+' operator?",
    answers: [
      { text: "__add__()", correct: true },
      { text: "__plus__()", correct: false },
      { text: "__sum__()", correct: false },
      { text: "__concat__()", correct: false }
    ]
  },
  {
    question: "Which magic method is used for object equality '=='?",
    answers: [
      { text: "__eq__()", correct: true },
      { text: "__cmp__()", correct: false },
      { text: "__equal__()", correct: false },
      { text: "__eqval__()", correct: false }
    ]
  },
  {
    question: "What does __len__() method define?",
    answers: [
      { text: "The size of the class", correct: false },
      { text: "The length when len() is called on an object", correct: true },
      { text: "The memory of the class", correct: false },
      { text: "The attributes count", correct: false }
    ]
  },
  {
    question: "Which OOP concept binds data and methods together?",
    answers: [
      { text: "Polymorphism", correct: false },
      { text: "Encapsulation", correct: true },
      { text: "Abstraction", correct: false },
      { text: "Inheritance", correct: false }
    ]
  },
  {
    question: "Which function returns the memory address of an object?",
    answers: [
      { text: "id()", correct: true },
      { text: "loc()", correct: false },
      { text: "addr()", correct: false },
      { text: "ref()", correct: false }
    ]
  },
  {
    question: "Which special method is used for string conversion of an object?",
    answers: [
      { text: "__str__()", correct: true },
      { text: "__init__()", correct: false },
      { text: "__call__()", correct: false },
      { text: "__name__()", correct: false }
    ]
  },
  {
    question: "Which special method is used to make objects callable like functions?",
    answers: [
      { text: "__call__()", correct: true },
      { text: "__str__()", correct: false },
      { text: "__exec__()", correct: false },
      { text: "__init__()", correct: false }
    ]
  },
  {
    question: "Which method is used to initialize class attributes before object creation?",
    answers: [
      { text: "__new__()", correct: true },
      { text: "__init__()", correct: false },
      { text: "__create__()", correct: false },
      { text: "__start__()", correct: false }
    ]
  },
  {
    question: "Which of these keywords prevents a class from being subclassed?",
    answers: [
      { text: "final", correct: false },
      { text: "sealed", correct: false },
      { text: "No keyword, but use metaclasses", correct: true },
      { text: "private", correct: false }
    ]
  },
  {
    question: "Which method returns the official string representation of an object?",
    answers: [
      { text: "__str__()", correct: false },
      { text: "__repr__()", correct: true },
      { text: "__doc__()", correct: false },
      { text: "__info__()", correct: false }
    ]
  },
  {
    question: "Which method is used to support iteration?",
    answers: [
      { text: "__iter__()", correct: true },
      { text: "__next__()", correct: false },
      { text: "__list__()", correct: false },
      { text: "__loop__()", correct: false }
    ]
  },
  {
    question: "Which method is used to fetch the next item in an iterator?",
    answers: [
      { text: "__next__()", correct: true },
      { text: "__iter__()", correct: false },
      { text: "__call__()", correct: false },
      { text: "__item__()", correct: false }
    ]
  },
  {
    question: "Which principle of OOP is illustrated by method overriding?",
    answers: [
      { text: "Polymorphism", correct: true },
      { text: "Encapsulation", correct: false },
      { text: "Abstraction", correct: false },
      { text: "Composition", correct: false }
    ]
  },
  {
    question: "Which concept allows defining a method once in a base class and using it in child classes?",
    answers: [
      { text: "Inheritance", correct: true },
      { text: "Polymorphism", correct: false },
      { text: "Encapsulation", correct: false },
      { text: "Abstraction", correct: false }
    ]
  },
  {
    question: "Which design approach is more flexible: composition or inheritance?",
    answers: [
      { text: "Composition", correct: true },
      { text: "Inheritance", correct: false },
      { text: "Both are equal", correct: false },
      { text: "Neither", correct: false }
    ]
  },
  {
    question: "Which built-in function lists all attributes and methods of an object?",
    answers: [
      { text: "list()", correct: false },
      { text: "dir()", correct: true },
      { text: "help()", correct: false },
      { text: "vars()", correct: false }
    ]
  },
  {
    question: "Which method defines object hashing?",
    answers: [
      { text: "__hash__()", correct: true },
      { text: "__eq__()", correct: false },
      { text: "__id__()", correct: false },
      { text: "__ref__()", correct: false }
    ]
  },
  {
    question: "Which method allows context management with 'with' keyword?",
    answers: [
      { text: "__enter__() and __exit__()", correct: true },
      { text: "__start__() and __stop__()", correct: false },
      { text: "__open__() and __close__()", correct: false },
      { text: "__init__() and __del__()", correct: false }
    ]
  },
  {
    question: "Which method allows comparison using '<' operator?",
    answers: [
      { text: "__lt__()", correct: true },
      { text: "__gt__()", correct: false },
      { text: "__eq__()", correct: false },
      { text: "__cmp__()", correct: false }
    ]
  },
  {
    question: "Which method allows objects to be used as context managers?",
    answers: [
      { text: "__enter__()", correct: true },
      { text: "__next__()", correct: false },
      { text: "__loop__()", correct: false },
      { text: "__hash__()", correct: false }
    ]
  },
  {
    question: "Which principle restricts direct access to data attributes?",
    answers: [
      { text: "Encapsulation", correct: true },
      { text: "Polymorphism", correct: false },
      { text: "Abstraction", correct: false },
      { text: "Inheritance", correct: false }
    ]
  },
  {
    question: "Which special method allows using 'len(obj)'?",
    answers: [
      { text: "__len__()", correct: true },
      { text: "__count__()", correct: false },
      { text: "__size__()", correct: false },
      { text: "__length__()", correct: false }
    ]
  },
  {
    question: "Which keyword is used to define a property in Python classes?",
    answers: [
      { text: "@property", correct: true },
      { text: "@staticmethod", correct: false },
      { text: "@classmethod", correct: false },
      { text: "@abstractmethod", correct: false }
    ]
  },
    {
      "question": "Which special method is used to create a string representation of an object for developers?",
      "answers": [
          {"text": "__repr__", "correct": true},
          {"text": "__str__", "correct": false},
          {"text": "__format__", "correct": false},
          {"text": "__print__", "correct": false}
      ]
  },
  {
      "question": "What does isinstance(obj, Class) return?",
      "answers": [
          {"text": "True if obj is an instance of Class or its subclass", "correct": true},
          {"text": "Only True if obj is exactly of Class", "correct": false},
          {"text": "Always False for subclasses", "correct": false},
          {"text": "Raises an error if obj is None", "correct": false}
      ]
  },
  {
      "question": "Which special method is called when using the 'in' operator on an object?",
      "answers": [
          {"text": "__contains__", "correct": true},
          {"text": "__iter__", "correct": false},
          {"text": "__getitem__", "correct": false},
          {"text": "__has__", "correct": false}
      ]
  }
],
dictionaries: [
    {
        "question": "Which data type in Python stores key-value pairs?",
        "answers": [
            {"text": "List", "correct": false},
            {"text": "Tuple", "correct": false},
            {"text": "Dictionary", "correct": true},
            {"text": "Set", "correct": false}
        ]
    },
    {
        "question": "What will len({'a':1, 'b':2, 'c':3}) return?",
        "answers": [
            {"text": "1", "correct": false},
            {"text": "2", "correct": false},
            {"text": "3", "correct": true},
            {"text": "Error", "correct": false}
        ]
    },
    {
        "question": "Which method is used to get all keys from a dictionary?",
        "answers": [
            {"text": "dict.values()", "correct": false},
            {"text": "dict.items()", "correct": false},
            {"text": "dict.keys()", "correct": true},
            {"text": "dict.get()", "correct": false}
        ]
    },
    {
        "question": "What does dict.get('key', default) do?",
        "answers": [
            {"text": "Removes the key", "correct": false},
            {"text": "Returns value if key exists else default", "correct": true},
            {"text": "Adds a new key", "correct": false},
            {"text": "Throws error if key missing", "correct": false}
        ]
    },
    {
        "question": "Which of these is NOT a valid dictionary method?",
        "answers": [
            {"text": "update()", "correct": false},
            {"text": "append()", "correct": true},
            {"text": "pop()", "correct": false},
            {"text": "clear()", "correct": false}
        ]
    },
    {
        "question": "Dictionaries in Python are:",
        "answers": [
            {"text": "Ordered (since Python 3.7)", "correct": true},
            {"text": "Unordered", "correct": false},
            {"text": "Immutable", "correct": false},
            {"text": "Sorted by default", "correct": false}
        ]
    },
    {
        "question": "Which of the following will create an empty dictionary?",
        "answers": [
            {"text": "{}", "correct": true},
            {"text": "[]", "correct": false},
            {"text": "set()", "correct": false},
            {"text": "()", "correct": false}
        ]
    },
    {
        "question": "What happens if you access a non-existent key directly?",
        "answers": [
            {"text": "Returns None", "correct": false},
            {"text": "Raises KeyError", "correct": true},
            {"text": "Creates the key", "correct": false},
            {"text": "Returns 0", "correct": false}
        ]
    },
    {
        "question": "Which method removes a key-value pair by key?",
        "answers": [
            {"text": "delete()", "correct": false},
            {"text": "remove()", "correct": false},
            {"text": "pop()", "correct": true},
            {"text": "discard()", "correct": false}
        ]
    },
    {
        "question": "What will dict.update({'x':10}) do?",
        "answers": [
            {"text": "Clear dictionary", "correct": false},
            {"text": "Add/modify key 'x' with value 10", "correct": true},
            {"text": "Delete key 'x'", "correct": false},
            {"text": "Return error", "correct": false}
        ]
    },
    {
        "question": "Which method returns all key-value pairs?",
        "answers": [
            {"text": "dict.keys()", "correct": false},
            {"text": "dict.values()", "correct": false},
            {"text": "dict.items()", "correct": true},
            {"text": "dict.get()", "correct": false}
        ]
    },
    {
        "question": "How do you merge two dictionaries in Python 3.9+?",
        "answers": [
            {"text": "dict1 + dict2", "correct": false},
            {"text": "dict1 | dict2", "correct": true},
            {"text": "dict1.append(dict2)", "correct": false},
            {"text": "merge(dict1, dict2)", "correct": false}
        ]
    },
    {
        "question": "Which function returns number of items in a dictionary?",
        "answers": [
            {"text": "count()", "correct": false},
            {"text": "size()", "correct": false},
            {"text": "len()", "correct": true},
            {"text": "length()", "correct": false}
        ]
    },
    {
        "question": "Which operator checks if a key exists in a dictionary?",
        "answers": [
            {"text": "in", "correct": true},
            {"text": "has", "correct": false},
            {"text": "contains", "correct": false},
            {"text": "exists", "correct": false}
        ]
    },
    {
        "question": "Which method removes all items from a dictionary?",
        "answers": [
            {"text": "delete()", "correct": false},
            {"text": "clear()", "correct": true},
            {"text": "remove()", "correct": false},
            {"text": "popall()", "correct": false}
        ]
    },
    {
        "question": "Can dictionary keys be mutable types?",
        "answers": [
            {"text": "Yes", "correct": false},
            {"text": "No", "correct": true},
            {"text": "Only lists", "correct": false},
            {"text": "Only sets", "correct": false}
        ]
    },
    {
        "question": "Which of the following is valid dictionary declaration?",
        "answers": [
            {"text": "{'a':1, 'b':2}", "correct": true},
            {"text": "{'a', 'b'}", "correct": false},
            {"text": "(1:'a', 2:'b')", "correct": false},
            {"text": "['a':1, 'b':2]", "correct": false}
        ]
    },
    {
        "question": "Which method is used to remove and return last inserted item?",
        "answers": [
            {"text": "pop()", "correct": false},
            {"text": "popitem()", "correct": true},
            {"text": "remove()", "correct": false},
            {"text": "delete()", "correct": false}
        ]
    },
    {
        "question": "What will {1:'a', 1:'b'} evaluate to?",
        "answers": [
            {"text": "{1:'a', 1:'b'}", "correct": false},
            {"text": "{1:'b'}", "correct": true},
            {"text": "Error", "correct": false},
            {"text": "{1:['a','b']} ", "correct": false}
        ]
    },
    {
        "question": "Which of the following creates a dictionary with keys a,b,c and default value 0?",
        "answers": [
            {"text": "dict(['a','b','c'],0)", "correct": false},
            {"text": "{}.fromkeys(['a','b','c'],0)", "correct": true},
            {"text": "{'a','b','c':0}", "correct": false},
            {"text": "dict.keys(['a','b','c'],0)", "correct": false}
        ]
    },
    {
        "question": "Which method safely returns a value without raising an error if key is missing?",
        "answers": [
            {"text": "get()", "correct": true},
            {"text": "pop()", "correct": false},
            {"text": "keys()", "correct": false},
            {"text": "items()", "correct": false}
        ]
    },
    {
        "question": "What will list({'x':1, 'y':2}) return?",
        "answers": [
            {"text": "['x','y']", "correct": true},
            {"text": "[1,2]", "correct": false},
            {"text": "[('x',1),('y',2)]", "correct": false},
            {"text": "dict_items", "correct": false}
        ]
    },
    {
        "question": "Which function converts two lists into a dictionary?",
        "answers": [
            {"text": "zip() + dict()", "correct": true},
            {"text": "map()", "correct": false},
            {"text": "pair()", "correct": false},
            {"text": "list()", "correct": false}
        ]
    },
    {
        "question": "Which method returns only values of a dictionary?",
        "answers": [
            {"text": "dict.items()", "correct": false},
            {"text": "dict.values()", "correct": true},
            {"text": "dict.keys()", "correct": false},
            {"text": "dict.get()", "correct": false}
        ]
    },
    {
        "question": "Which of these statements is true about dictionaries?",
        "answers": [
            {"text": "Keys must be unique", "correct": true},
            {"text": "Values must be unique", "correct": false},
            {"text": "Keys can be lists", "correct": false},
            {"text": "Dictionaries are immutable", "correct": false}
        ]
    },
    {
        "question": "What will {'a':1,'b':2}.get('c') return?",
        "answers": [
            {"text": "None", "correct": true},
            {"text": "0", "correct": false},
            {"text": "Error", "correct": false},
            {"text": "''", "correct": false}
        ]
    },
    {
        "question": "Which method creates a shallow copy of a dictionary?",
        "answers": [
            {"text": "copy()", "correct": true},
            {"text": "clone()", "correct": false},
            {"text": "dict()", "correct": false},
            {"text": "duplicate()", "correct": false}
        ]
    },
    {
        "question": "What will happen if you do del dict['x'] where 'x' is not present?",
        "answers": [
            {"text": "Nothing", "correct": false},
            {"text": "Raises KeyError", "correct": true},
            {"text": "Returns None", "correct": false},
            {"text": "Adds 'x' with None", "correct": false}
        ]
    },
    {
        "question": "Which of the following is valid nested dictionary?",
        "answers": [
            {"text": "{'a': {'b': 2}}", "correct": true},
            {"text": "{'a': ['b': 2]}", "correct": false},
            {"text": "{'a', {'b': 2}}", "correct": false},
            {"text": "dict(a: dict(b:2))", "correct": false}
        ]
    },
    {
        "question": "Which method can be used to set a default value if key does not exist?",
        "answers": [
            {"text": "setdefault()", "correct": true},
            {"text": "get()", "correct": false},
            {"text": "update()", "correct": false},
            {"text": "default()", "correct": false}
        ]
    },
    {
        "question": "Which method returns all dictionary keys and values as tuples?",
        "answers": [
            {"text": "items()", "correct": true},
            {"text": "pairs()", "correct": false},
            {"text": "tuples()", "correct": false},
            {"text": "enumerate()", "correct": false}
        ]
    },
    {
        "question": "What is the output of dict(a=1, b=2)?",
        "answers": [
            {"text": "{'a':1, 'b':2}", "correct": true},
            {"text": "{'a','b'}", "correct": false},
            {"text": "{1:'a', 2:'b'}", "correct": false},
            {"text": "[('a',1),('b',2)]", "correct": false}
        ]
    },
    {
        "question": "Which statement is true about dictionary values?",
        "answers": [
            {"text": "They can be any data type", "correct": true},
            {"text": "They must be unique", "correct": false},
            {"text": "They must be immutable", "correct": false},
            {"text": "They must be numbers only", "correct": false}
        ]
    },
    {
        "question": "What will bool({}) evaluate to?",
        "answers": [
            {"text": "False", "correct": true},
            {"text": "True", "correct": false},
            {"text": "Error", "correct": false},
            {"text": "None", "correct": false}
        ]
    },
    {
        "question": "Which function converts a dictionary into a list of (key,value) tuples?",
        "answers": [
            {"text": "list(dict.items())", "correct": true},
            {"text": "dict.to_list()", "correct": false},
            {"text": "pairs()", "correct": false},
            {"text": "tuple()", "correct": false}
        ]
    },
    {
        "question": "What is the default return of dict.pop(key) if key not found and no default is given?",
        "answers": [
            {"text": "KeyError", "correct": true},
            {"text": "None", "correct": false},
            {"text": "0", "correct": false},
            {"text": "False", "correct": false}
        ]
    },
    {
        "question": "Which keyword is used to iterate keys in a dictionary?",
        "answers": [
            {"text": "for key in dict", "correct": true},
            {"text": "for key of dict", "correct": false},
            {"text": "foreach dict", "correct": false},
            {"text": "loop dict", "correct": false}
        ]
    },
    {
        "question": "What is the result of {'a':1} == {'a':1}?",
        "answers": [
            {"text": "True", "correct": true},
            {"text": "False", "correct": false},
            {"text": "Error", "correct": false},
            {"text": "None", "correct": false}
        ]
    },
    {
        "question": "Which built-in function gives dictionary attributes and methods?",
        "answers": [
            {"text": "dir()", "correct": true},
            {"text": "vars()", "correct": false},
            {"text": "help()", "correct": false},
            {"text": "methods()", "correct": false}
        ]
    },
    {
        "question": "What does dict comprehension {k:k*k for k in range(3)} return?",
        "answers": [
            {"text": "{0:0,1:1,2:4}", "correct": true},
            {"text": "[0,1,4]", "correct": false},
            {"text": "{0:'0',1:'1',2:'2'}", "correct": false},
            {"text": "Error", "correct": false}
        ]
    },
    {
        "question": "Which statement clears all items from dict d?",
        "answers": [
            {"text": "d.clear()", "correct": true},
            {"text": "clear(d)", "correct": false},
            {"text": "d.remove()", "correct": false},
            {"text": "delete(d)", "correct": false}
        ]
    },
    {
        "question": "Which method returns view objects of dictionary keys?",
        "answers": [
            {"text": "keys()", "correct": true},
            {"text": "items()", "correct": false},
            {"text": "values()", "correct": false},
            {"text": "views()", "correct": false}
        ]
    },
    {
        "question": "Which function converts a sequence of pairs into a dictionary?",
        "answers": [
            {"text": "dict()", "correct": true},
            {"text": "set()", "correct": false},
            {"text": "list()", "correct": false},
            {"text": "tuple()", "correct": false}
        ]
    },
    {
        "question": "Which method can be used to update multiple keys at once?",
        "answers": [
            {"text": "update()", "correct": true},
            {"text": "append()", "correct": false},
            {"text": "extend()", "correct": false},
            {"text": "merge()", "correct": false}
        ]
    },
    {
        "question": "What is the return type of dict.items()?",
        "answers": [
            {"text": "dict_items", "correct": true},
            {"text": "list", "correct": false},
            {"text": "tuple", "correct": false},
            {"text": "set", "correct": false}
        ]
    },
    {
        "question": "Which method is useful to provide default values for missing dictionary keys?",
        "answers": [
            {"text": "collections.defaultdict", "correct": true},
            {"text": "dict.default()", "correct": false},
            {"text": "dict.set()", "correct": false},
            {"text": "dict()", "correct": false}
        ]
    },
      {
      "question": "What will be the result of dict.fromkeys(['a','b'], 1)?",
      "answers": [
          {"text": "{'a':1,'b':1}", "correct": true},
          {"text": "{'a':None,'b':None}", "correct": false},
          {"text": "{'a':[1],'b':[1]}", "correct": false},
          {"text": "Error", "correct": false}
      ]
  },
  {
      "question": "Which of the following methods is used to copy all items from one dictionary to another?",
      "answers": [
          {"text": "update()", "correct": true},
          {"text": "append()", "correct": false},
          {"text": "copy()", "correct": false},
          {"text": "extend()", "correct": false}
      ]
  },
  {
      "question": "What is the output of bool({'key':None})?",
      "answers": [
          {"text": "True", "correct": true},
          {"text": "False", "correct": false},
          {"text": "None", "correct": false},
          {"text": "Error", "correct": false}
      ]
  },
  {
      "question": "Which of the following expressions creates a dictionary comprehension?",
      "answers": [
          {"text": "{x: x**2 for x in range(3)}", "correct": true},
          {"text": "(x: x**2 for x in range(3))", "correct": false},
          {"text": "[x: x**2 for x in range(3)]", "correct": false},
          {"text": "dict(x**2 for x in range(3))", "correct": false}
      ]
  }
],
file: [
  {
    question: "Which function is used to open a file in Python?",
    answers: [
      { text: "open()", correct: true },
      { text: "file()", correct: false },
      { text: "read()", correct: false },
      { text: "os.open()", correct: false }
    ]
  },
  {
    question: "What is the default mode of the open() function?",
    answers: [
      { text: "w", correct: false },
      { text: "r", correct: true },
      { text: "a", correct: false },
      { text: "rb", correct: false }
    ]
  },
  {
    question: "Which mode is used to write to a file?",
    answers: [
      { text: "r", correct: false },
      { text: "w", correct: true },
      { text: "a", correct: false },
      { text: "x", correct: false }
    ]
  },
  {
    question: "What happens if you open a file in 'w' mode and it already exists?",
    answers: [
      { text: "Appends data", correct: false },
      { text: "Deletes existing content", correct: true },
      { text: "Throws error", correct: false },
      { text: "Reads content", correct: false }
    ]
  },
  {
    question: "Which mode opens a file for appending?",
    answers: [
      { text: "a", correct: true },
      { text: "w", correct: false },
      { text: "r", correct: false },
      { text: "rw", correct: false }
    ]
  },
  {
    question: "Which mode is used to create a new file and fail if it exists?",
    answers: [
      { text: "w", correct: false },
      { text: "x", correct: true },
      { text: "a", correct: false },
      { text: "r", correct: false }
    ]
  },
  {
    question: "What does file.read() return?",
    answers: [
      { text: "A string", correct: true },
      { text: "A list", correct: false },
      { text: "An integer", correct: false },
      { text: "A dictionary", correct: false }
    ]
  },
  {
    question: "What does file.readline() do?",
    answers: [
      { text: "Reads all lines", correct: false },
      { text: "Reads one line", correct: true },
      { text: "Writes one line", correct: false },
      { text: "Skips line", correct: false }
    ]
  },
  {
    question: "What does file.readlines() return?",
    answers: [
      { text: "A string", correct: false },
      { text: "A list of lines", correct: true },
      { text: "An integer", correct: false },
      { text: "None", correct: false }
    ]
  },
  {
    question: "Which method is used to write text into a file?",
    answers: [
      { text: "write()", correct: true },
      { text: "append()", correct: false },
      { text: "print()", correct: false },
      { text: "insert()", correct: false }
    ]
  },
  {
    question: "Which method writes a list of strings into a file?",
    answers: [
      { text: "writelines()", correct: true },
      { text: "write()", correct: false },
      { text: "append()", correct: false },
      { text: "insert()", correct: false }
    ]
  },
  {
    question: "How do you close a file in Python?",
    answers: [
      { text: "end()", correct: false },
      { text: "close()", correct: true },
      { text: "stop()", correct: false },
      { text: "exit()", correct: false }
    ]
  },
  {
    question: "What is the advantage of using 'with open() as f:'?",
    answers: [
      { text: "Faster execution", correct: false },
      { text: "Automatically closes file", correct: true },
      { text: "Avoids syntax errors", correct: false },
      { text: "Reads binary data only", correct: false }
    ]
  },
  {
    question: "What is 'rb' mode used for?",
    answers: [
      { text: "Read text file", correct: false },
      { text: "Read binary file", correct: true },
      { text: "Read and write text", correct: false },
      { text: "Read line by line", correct: false }
    ]
  },
  {
    question: "What is 'wb' mode used for?",
    answers: [
      { text: "Write text file", correct: false },
      { text: "Write binary file", correct: true },
      { text: "Write JSON data", correct: false },
      { text: "Write line by line", correct: false }
    ]
  },
  {
    question: "What will happen if you try to read a closed file?",
    answers: [
      { text: "It reopens automatically", correct: false },
      { text: "Throws ValueError", correct: true },
      { text: "Returns empty string", correct: false },
      { text: "Runs successfully", correct: false }
    ]
  },
  {
    question: "What is the output of len(open('test.txt').read())?",
    answers: [
      { text: "Number of lines", correct: false },
      { text: "Number of characters", correct: true },
      { text: "File size in KB", correct: false },
      { text: "Error", correct: false }
    ]
  },
  {
    question: "Which exception is raised when a file is not found?",
    answers: [
      { text: "IOError", correct: true },
      { text: "FileError", correct: false },
      { text: "ValueError", correct: false },
      { text: "IndexError", correct: false }
    ]
  },
  {
    question: "Which mode allows both reading and writing?",
    answers: [
      { text: "rw", correct: false },
      { text: "r+", correct: true },
      { text: "wr", correct: false },
      { text: "ra", correct: false }
    ]
  },
  {
    question: "What does file.tell() return?",
    answers: [
      { text: "File size", correct: false },
      { text: "Current file pointer position", correct: true },
      { text: "Number of lines", correct: false },
      { text: "File encoding", correct: false }
    ]
  },
{
  question: "Which function moves the file pointer to a specific position?",
  answers: [
    { text: "file.move()", correct: false },
    { text: "seek()", correct: true },
    { text: "goto()", correct: false },
    { text: "shift()", correct: false }
  ]
},
{
  question: "What will file.seek(0) do?",
  answers: [
    { text: "Closes the file", correct: false },
    { text: "Moves pointer to beginning", correct: true },
    { text: "Moves pointer to end", correct: false },
    { text: "Deletes content", correct: false }
  ]
},
{
  question: "Which method is used to check if a file is writable?",
  answers: [
    { text: "file.writable()", correct: true },
    { text: "file.write()", correct: false },
    { text: "file.canWrite()", correct: false },
    { text: "file.mode()", correct: false }
  ]
},
{
  question: "Which method checks if a file is readable?",
  answers: [
    { text: "file.readable()", correct: true },
    { text: "file.read()", correct: false },
    { text: "file.canRead()", correct: false },
    { text: "file.mode()", correct: false }
  ]
},
{
  question: "What does file.flush() do?",
  answers: [
    { text: "Closes the file", correct: false },
    { text: "Clears buffer and writes to disk", correct: true },
    { text: "Deletes file data", correct: false },
    { text: "Reloads file", correct: false }
  ]
},
{
  question: "Which attribute gives the name of a file object?",
  answers: [
    { text: "file.filename", correct: false },
    { text: "file.name", correct: true },
    { text: "file.path", correct: false },
    { text: "file.dir", correct: false }
  ]
},
{
  question: "What does 'a+' mode mean?",
  answers: [
    { text: "Read only", correct: false },
    { text: "Read and append", correct: true },
    { text: "Write only", correct: false },
    { text: "Binary append", correct: false }
  ]
},
{
  question: "What does 'w+' mode do?",
  answers: [
    { text: "Read only", correct: false },
    { text: "Read and write (truncate file)", correct: true },
    { text: "Append only", correct: false },
    { text: "Binary mode", correct: false }
  ]
},
{
  question: "What does 'r+' mode do?",
  answers: [
    { text: "Read only", correct: false },
    { text: "Read and write (without truncating)", correct: true },
    { text: "Write only", correct: false },
    { text: "Append only", correct: false }
  ]
},
{
  question: "What does os.remove('file.txt') do?",
  answers: [
    { text: "Renames file", correct: false },
    { text: "Deletes file", correct: true },
    { text: "Moves file", correct: false },
    { text: "Clears file contents", correct: false }
  ]
},
{
  question: "Which module is used for advanced file operations?",
  answers: [
    { text: "file", correct: false },
    { text: "os", correct: true },
    { text: "sys", correct: false },
    { text: "shutil", correct: false }
  ]
},
{
  question: "Which module is used to copy or move files?",
  answers: [
    { text: "os", correct: false },
    { text: "shutil", correct: true },
    { text: "sys", correct: false },
    { text: "re", correct: false }
  ]
},
{
  question: "What does os.rename('old.txt','new.txt') do?",
  answers: [
    { text: "Deletes file", correct: false },
    { text: "Renames file", correct: true },
    { text: "Copies file", correct: false },
    { text: "Moves file", correct: false }
  ]
},
{
  question: "What does file.encoding return?",
  answers: [
    { text: "File mode", correct: false },
    { text: "Encoding type", correct: true },
    { text: "File name", correct: false },
    { text: "File path", correct: false }
  ]
},
{
  question: "Which mode is used to read and write in binary?",
    answers: [
      { text: "rw", correct: false },
      { text: "rb+", correct: true },
      { text: "wb", correct: false },
      { text: "ab", correct: false }
    ]
},
{
  question: "Which Python statement is best for handling files safely?",
  answers: [
    { text: "open()", correct: false },
    { text: "with open()", correct: true },
    { text: "try open()", correct: false },
    { text: "safeopen()", correct: false }
  ]
},
{
  question: "What is returned by file.read(5)?",
  answers: [
    { text: "5 lines", correct: false },
    { text: "5 characters", correct: true },
    { text: "5 words", correct: false },
    { text: "None", correct: false }
  ]
},
{
  question: "Which method checks if the file is closed?",
  answers: [
    { text: "file.closed", correct: true },
    { text: "file.isclosed()", correct: false },
    { text: "file.close()", correct: false },
    { text: "file.done()", correct: false }
  ]
},
{
  question: "What does os.path.exists('file.txt') return?",
  answers: [
    { text: "File size", correct: false },
    { text: "True/False", correct: true },
    { text: "File name", correct: false },
    { text: "File extension", correct: false }
  ]
},
{
  question: "Which method returns file descriptor?",
  answers: [
    { text: "file.fileno()", correct: true },
    { text: "file.descriptor()", correct: false },
    { text: "file.id()", correct: false },
    { text: "file.handle()", correct: false }
  ]
},
{
  question: "What does file.mode return?",
  answers: [
    { text: "Encoding type", correct: false },
    { text: "Access mode", correct: true },
    { text: "File path", correct: false },
    { text: "File size", correct: false }
  ]
},
{
  question: "What does shutil.copy('a.txt','b.txt') do?",
  answers: [
    { text: "Moves file", correct: false },
    { text: "Copies file", correct: true },
    { text: "Renames file", correct: false },
    { text: "Deletes file", correct: false }
  ]
},
{
  question: "Which mode should be used to append binary data?",
  answers: [
    { text: "a", correct: false },
    { text: "ab", correct: true },
    { text: "wb", correct: false },
    { text: "rb", correct: false }
  ]
},
{
  question: "What is the output of open('test.txt','r').name?",
  answers: [
    { text: "File path", correct: false },
    { text: "File name", correct: true },
    { text: "File mode", correct: false },
    { text: "None", correct: false }
  ]
},
{
  question: "Which function checks file size?",
  answers: [
    { text: "os.path.getsize()", correct: true },
    { text: "file.size()", correct: false },
    { text: "shutil.size()", correct: false },
    { text: "sys.getsize()", correct: false }
  ]
},
{
  question: "What does 'b' in file mode stand for?",
  answers: [
    { text: "buffered", correct: false },
    { text: "binary", correct: true },
    { text: "backup", correct: false },
    { text: "basic", correct: false }
  ]
},
{
  question: "Which method moves pointer to end of file?",
  answers: [
    { text: "seek(0)", correct: false },
    { text: "seek(0,2)", correct: true },
    { text: "tell()", correct: false },
    { text: "end()", correct: false }
  ]
},
{
  question: "Which mode truncates file before writing?",
  answers: [
    { text: "w", correct: true },
    { text: "a", correct: false },
    { text: "x", correct: false },
    { text: "r", correct: false }
  ]
},
{
  question: "What is the difference between 'w' and 'a'?",
  answers: [
    { text: "Both overwrite file", correct: false },
    { text: "w overwrites, a appends", correct: true },
    { text: "a overwrites, w appends", correct: false },
    { text: "No difference", correct: false }
  ]
},
{
  question: "Which Python method reads file line by line efficiently?",
  answers: [
    { text: "for line in file", correct: true },
    { text: "file.readline()", correct: false },
    { text: "file.read()", correct: false },
    { text: "file.readlines()", correct: false }
  ]
},
{
  question: "Which method closes file automatically?",
  answers: [
    { text: "with open()", correct: true },
    { text: "file.close()", correct: false },
    { text: "file.end()", correct: false },
    { text: "os.close()", correct: false }
  ]
},
{
  question: "Which Python function checks if a path is a file?",
  answers: [
    { text: "os.isfile()", correct: false },
    { text: "os.path.isfile()", correct: true },
    { text: "os.isfile()", correct: false },
    { text: "path.file()", correct: false }
  ]
},
{
  question: "Which mode is used for text files?",
  answers: [
    { text: "t", correct: true },
    { text: "b", correct: false },
    { text: "x", correct: false },
    { text: "rw", correct: false }
  ]
},
{
  question: "What does file.read().splitlines() return?",
  answers: [
    { text: "List of words", correct: false },
    { text: "List of lines without \\n", correct: true },
    { text: "Dictionary of lines", correct: false },
    { text: "Tuple of lines", correct: false }
  ]
},
{
  question: "What does file.seek(0,2) + tell() represent?",
  answers: [
    { text: "End of file position (size)", correct: true },
    { text: "Start of file", correct: false },
    { text: "Middle of file", correct: false },
    { text: "File encoding", correct: false }
  ]
},
{
  question: "Which method copies file with metadata?",
  answers: [
    { text: "shutil.copy2()", correct: true },
    { text: "shutil.copy()", correct: false },
    { text: "os.copy()", correct: false },
    { text: "file.copy()", correct: false }
  ]
},
{
  question: "Which mode is used to read a non-existing file?",
  answers: [
    { text: "r", correct: false },
    { text: "w", correct: true },
    { text: "rb", correct: false },
    { text: "a", correct: false }
  ]
}
],
exception: [
  {
    "question": "Which keyword is used to handle exceptions in Python?",
    "answers": [
      {"text": "catch", "correct": false},
      {"text": "try", "correct": false},
      {"text": "except", "correct": true},
      {"text": "handle", "correct": false}
    ]
  },
  {
    "question": "Which block must always be used with try?",
    "answers": [
      {"text": "except", "correct": false},
      {"text": "finally", "correct": false},
      {"text": "try alone is valid", "correct": true},
      {"text": "raise", "correct": false}
    ]
  },
  {
    "question": "What will happen if an exception occurs in try but no except block matches?",
    "answers": [
      {"text": "Python ignores the error", "correct": false},
      {"text": "The program crashes with the exception", "correct": true},
      {"text": "finally block prevents error", "correct": false},
      {"text": "It returns None", "correct": false}
    ]
  },
  {
    "question": "Which statement is used to manually throw an exception?",
    "answers": [
      {"text": "throw", "correct": false},
      {"text": "raise", "correct": true},
      {"text": "except", "correct": false},
      {"text": "error", "correct": false}
    ]
  },
  {
    "question": "Which block is always executed whether or not an exception occurs?",
    "answers": [
      {"text": "finally", "correct": true},
      {"text": "except", "correct": false},
      {"text": "raise", "correct": false},
      {"text": "assert", "correct": false}
    ]
  },
  {
    "question": "What is the base class for all exceptions in Python?",
    "answers": [
      {"text": "BaseError", "correct": false},
      {"text": "Exception", "correct": true},
      {"text": "Error", "correct": false},
      {"text": "RuntimeError", "correct": false}
    ]
  },
  {
    "question": "Which of these exceptions is raised for invalid list indexing?",
    "answers": [
      {"text": "ValueError", "correct": false},
      {"text": "IndexError", "correct": true},
      {"text": "KeyError", "correct": false},
      {"text": "TypeError", "correct": false}
    ]
  },
  {
    "question": "Which exception is raised when dividing by zero?",
    "answers": [
      {"text": "ZeroDivisionError", "correct": true},
      {"text": "ArithmeticError", "correct": false},
      {"text": "ValueError", "correct": false},
      {"text": "MathError", "correct": false}
    ]
  },
  {
    "question": "What will open('nofile.txt') do if file does not exist?",
    "answers": [
      {"text": "Create the file", "correct": false},
      {"text": "Raise FileNotFoundError", "correct": true},
      {"text": "Return None", "correct": false},
      {"text": "Raise ValueError", "correct": false}
    ]
  },
  {
    "question": "Which exception is raised when converting 'abc' to int?",
    "answers": [
      {"text": "TypeError", "correct": false},
      {"text": "ValueError", "correct": true},
      {"text": "KeyError", "correct": false},
      {"text": "AttributeError", "correct": false}
    ]
  },
  {
    "question": "Which keyword is used to check if a block of code raises an error?",
    "answers": [
      {"text": "try", "correct": true},
      {"text": "except", "correct": false},
      {"text": "catch", "correct": false},
      {"text": "raise", "correct": false}
    ]
  },
  {
    "question": "Can multiple except blocks be used with one try?",
    "answers": [
      {"text": "Yes", "correct": true},
      {"text": "No", "correct": false},
      {"text": "Only with finally", "correct": false},
      {"text": "Only with else", "correct": false}
    ]
  },
  {
    "question": "Which block executes only if no exception occurs?",
    "answers": [
      {"text": "else", "correct": true},
      {"text": "except", "correct": false},
      {"text": "finally", "correct": false},
      {"text": "raise", "correct": false}
    ]
  },
  {
    "question": "Which exception is raised when accessing a non-existent dictionary key?",
    "answers": [
      {"text": "IndexError", "correct": false},
      {"text": "KeyError", "correct": true},
      {"text": "ValueError", "correct": false},
      {"text": "TypeError", "correct": false}
    ]
  },
  {
    "question": "Which of the following exceptions is a subclass of LookupError?",
    "answers": [
      {"text": "IndexError", "correct": true},
      {"text": "ValueError", "correct": false},
      {"text": "ZeroDivisionError", "correct": false},
      {"text": "AttributeError", "correct": false}
    ]
  },
  {
    "question": "Which exception is raised when calling an undefined attribute?",
    "answers": [
      {"text": "NameError", "correct": false},
      {"text": "AttributeError", "correct": true},
      {"text": "TypeError", "correct": false},
      {"text": "KeyError", "correct": false}
    ]
  },
  {
    "question": "Which statement is true about finally block?",
    "answers": [
      {"text": "It always executes", "correct": true},
      {"text": "It executes only if an exception occurs", "correct": false},
      {"text": "It executes only if no exception occurs", "correct": false},
      {"text": "It executes only when program ends", "correct": false}
    ]
  },
  {
    "question": "Which error occurs when you call a function with wrong number of arguments?",
    "answers": [
      {"text": "ArgumentError", "correct": false},
      {"text": "TypeError", "correct": true},
      {"text": "ValueError", "correct": false},
      {"text": "KeyError", "correct": false}
    ]
  },
  {
    "question": "What does the assert statement raise if condition fails?",
    "answers": [
      {"text": "AssertionError", "correct": true},
      {"text": "ValueError", "correct": false},
      {"text": "RuntimeError", "correct": false},
      {"text": "TypeError", "correct": false}
    ]
  },
  {
    "question": "Which of the following is a built-in exception in Python?",
    "answers": [
      {"text": "MemoryError", "correct": true},
      {"text": "Syntax", "correct": false},
      {"text": "CompileError", "correct": false},
      {"text": "NullPointerError", "correct": false}
    ]
  },
  {
    "question": "Which keyword is used to handle exceptions in Python?",
    "answers": [
      {"text": "catch", "correct": false},
      {"text": "try", "correct": false},
      {"text": "except", "correct": true},
      {"text": "handle", "correct": false}
    ]
  },
  {
    "question": "Which block must always be used with try?",
    "answers": [
      {"text": "except", "correct": false},
      {"text": "finally", "correct": false},
      {"text": "try alone is valid", "correct": true},
      {"text": "raise", "correct": false}
    ]
  },
  {
    "question": "What will happen if an exception occurs in try but no except block matches?",
    "answers": [
      {"text": "Python ignores the error", "correct": false},
      {"text": "The program crashes with the exception", "correct": true},
      {"text": "finally block prevents error", "correct": false},
      {"text": "It returns None", "correct": false}
    ]
  },
  {
    "question": "Which statement is used to manually throw an exception?",
    "answers": [
      {"text": "throw", "correct": false},
      {"text": "raise", "correct": true},
      {"text": "except", "correct": false},
      {"text": "error", "correct": false}
    ]
  },
  {
    "question": "Which block is always executed whether or not an exception occurs?",
    "answers": [
      {"text": "finally", "correct": true},
      {"text": "except", "correct": false},
      {"text": "raise", "correct": false},
      {"text": "assert", "correct": false}
    ]
  },
  {
    "question": "What is the base class for all exceptions in Python?",
    "answers": [
      {"text": "BaseError", "correct": false},
      {"text": "Exception", "correct": true},
      {"text": "Error", "correct": false},
      {"text": "RuntimeError", "correct": false}
    ]
  },
  {
    "question": "Which of these exceptions is raised for invalid list indexing?",
    "answers": [
      {"text": "ValueError", "correct": false},
      {"text": "IndexError", "correct": true},
      {"text": "KeyError", "correct": false},
      {"text": "TypeError", "correct": false}
    ]
  },
  {
    "question": "Which exception is raised when dividing by zero?",
    "answers": [
      {"text": "ZeroDivisionError", "correct": true},
      {"text": "ArithmeticError", "correct": false},
      {"text": "ValueError", "correct": false},
      {"text": "MathError", "correct": false}
    ]
  },
  {
    "question": "What will open('nofile.txt') do if file does not exist?",
    "answers": [
      {"text": "Create the file", "correct": false},
      {"text": "Raise FileNotFoundError", "correct": true},
      {"text": "Return None", "correct": false},
      {"text": "Raise ValueError", "correct": false}
    ]
  },
  {
    "question": "Which exception is raised when converting 'abc' to int?",
    "answers": [
      {"text": "TypeError", "correct": false},
      {"text": "ValueError", "correct": true},
      {"text": "KeyError", "correct": false},
      {"text": "AttributeError", "correct": false}
    ]
  },
  {
    "question": "Which keyword is used to check if a block of code raises an error?",
    "answers": [
      {"text": "try", "correct": true},
      {"text": "except", "correct": false},
      {"text": "catch", "correct": false},
      {"text": "raise", "correct": false}
    ]
  },
  {
    "question": "Can multiple except blocks be used with one try?",
    "answers": [
      {"text": "Yes", "correct": true},
      {"text": "No", "correct": false},
      {"text": "Only with finally", "correct": false},
      {"text": "Only with else", "correct": false}
    ]
  },
  {
    "question": "Which block executes only if no exception occurs?",
    "answers": [
      {"text": "else", "correct": true},
      {"text": "except", "correct": false},
      {"text": "finally", "correct": false},
      {"text": "raise", "correct": false}
    ]
  },
  {
    "question": "Which exception is raised when accessing a non-existent dictionary key?",
    "answers": [
      {"text": "IndexError", "correct": false},
      {"text": "KeyError", "correct": true},
      {"text": "ValueError", "correct": false},
      {"text": "TypeError", "correct": false}
    ]
  },
  {
    "question": "Which of the following exceptions is a subclass of LookupError?",
    "answers": [
      {"text": "IndexError", "correct": true},
      {"text": "ValueError", "correct": false},
      {"text": "ZeroDivisionError", "correct": false},
      {"text": "AttributeError", "correct": false}
    ]
  },
  {
    "question": "Which exception is raised when calling an undefined attribute?",
    "answers": [
      {"text": "NameError", "correct": false},
      {"text": "AttributeError", "correct": true},
      {"text": "TypeError", "correct": false},
      {"text": "KeyError", "correct": false}
    ]
  },
  {
    "question": "Which statement is true about finally block?",
    "answers": [
      {"text": "It always executes", "correct": true},
      {"text": "It executes only if an exception occurs", "correct": false},
      {"text": "It executes only if no exception occurs", "correct": false},
      {"text": "It executes only when program ends", "correct": false}
    ]
  },
  {
    "question": "Which error occurs when you call a function with wrong number of arguments?",
    "answers": [
      {"text": "ArgumentError", "correct": false},
      {"text": "TypeError", "correct": true},
      {"text": "ValueError", "correct": false},
      {"text": "KeyError", "correct": false}
    ]
  },
  {
    "question": "What does the assert statement raise if condition fails?",
    "answers": [
      {"text": "AssertionError", "correct": true},
      {"text": "ValueError", "correct": false},
      {"text": "RuntimeError", "correct": false},
      {"text": "TypeError", "correct": false}
    ]
  },
  {
    "question": "Which of the following is a built-in exception in Python?",
    "answers": [
      {"text": "MemoryError", "correct": true},
      {"text": "Syntax", "correct": false},
      {"text": "CompileError", "correct": false},
      {"text": "NullPointerError", "correct": false}
    ]
  },
  {
    "question": "Which exception is raised for undefined variables?",
    "answers": [
      {"text": "NameError", "correct": true},
      {"text": "TypeError", "correct": false},
      {"text": "AttributeError", "correct": false},
      {"text": "KeyError", "correct": false}
    ]
  },
  {
    "question": "Which exception is the base of all arithmetic errors?",
    "answers": [
      {"text": "ArithmeticError", "correct": true},
      {"text": "MathError", "correct": false},
      {"text": "ValueError", "correct": false},
      {"text": "SyntaxError", "correct": false}
    ]
  },
  {
    "question": "What does except Exception as e do?",
    "answers": [
      {"text": "Catches any exception object as e", "correct": true},
      {"text": "Catches only BaseException", "correct": false},
      {"text": "Catches only SyntaxError", "correct": false},
      {"text": "Throws error", "correct": false}
    ]
  },
  {
    "question": "Which exception is raised when importing a non-existent module?",
    "answers": [
      {"text": "ImportError", "correct": true},
      {"text": "ModuleNotFoundError", "correct": true},
      {"text": "NameError", "correct": false},
      {"text": "KeyError", "correct": false}
    ]
  },
  {
    "question": "What is raised when input() receives EOF?",
    "answers": [
      {"text": "EOFError", "correct": true},
      {"text": "StopIteration", "correct": false},
      {"text": "NameError", "correct": false},
      {"text": "RuntimeError", "correct": false}
    ]
  },
  {
    "question": "Which exception is raised when iterating past end of iterator?",
    "answers": [
      {"text": "StopIteration", "correct": true},
      {"text": "EOFError", "correct": false},
      {"text": "IndexError", "correct": false},
      {"text": "RuntimeError", "correct": false}
    ]
  },
  {
    "question": "What is raised when function annotations are misused?",
    "answers": [
      {"text": "TypeError", "correct": true},
      {"text": "ValueError", "correct": false},
      {"text": "NameError", "correct": false},
      {"text": "AssertionError", "correct": false}
    ]
  },
  {
    "question": "Which exception occurs if int('10.5') is executed?",
    "answers": [
      {"text": "ValueError", "correct": true},
      {"text": "TypeError", "correct": false},
      {"text": "SyntaxError", "correct": false},
      {"text": "RuntimeError", "correct": false}
    ]
  },
  {
    "question": "Which of these is raised for invalid operations on types?",
    "answers": [
      {"text": "TypeError", "correct": true},
      {"text": "ValueError", "correct": false},
      {"text": "KeyError", "correct": false},
      {"text": "IndexError", "correct": false}
    ]
  },
  {
    "question": "Which exception is raised when eval() gets invalid expression?",
    "answers": [
      {"text": "SyntaxError", "correct": true},
      {"text": "NameError", "correct": false},
      {"text": "ValueError", "correct": false},
      {"text": "KeyError", "correct": false}
    ]
  },
  {
    "question": "Which exception is the base class of all errors?",
    "answers": [
      {"text": "BaseException", "correct": true},
      {"text": "Exception", "correct": false},
      {"text": "RuntimeError", "correct": false},
      {"text": "SystemExit", "correct": false}
    ]
  },
  {
    "question": "Which exception causes program termination without error?",
    "answers": [
      {"text": "SystemExit", "correct": true},
      {"text": "KeyboardInterrupt", "correct": false},
      {"text": "EOFError", "correct": false},
      {"text": "StopIteration", "correct": false}
    ]
  },
  {
    "question": "Which exception is raised when pressing Ctrl+C?",
    "answers": [
      {"text": "KeyboardInterrupt", "correct": true},
      {"text": "SystemExit", "correct": false},
      {"text": "EOFError", "correct": false},
      {"text": "RuntimeError", "correct": false}
    ]
  },
  {
    "question": "What does try-except-finally guarantee?",
    "answers": [
      {"text": "finally always runs", "correct": true},
      {"text": "except always runs", "correct": false},
      {"text": "try always runs", "correct": false},
      {"text": "Error is ignored", "correct": false}
    ]
  },
  {
    "question": "What is raised when accessing a missing environment variable with os.environ[]?",
    "answers": [
      {"text": "KeyError", "correct": true},
      {"text": "ValueError", "correct": false},
      {"text": "NameError", "correct": false},
      {"text": "TypeError", "correct": false}
    ]
  },
  {
    "question": "Which exception is thrown when recursion limit is reached?",
    "answers": [
      {"text": "RecursionError", "correct": true},
      {"text": "RuntimeError", "correct": false},
      {"text": "StackOverflowError", "correct": false},
      {"text": "DepthError", "correct": false}
    ]
  },
  {
    "question": "Which block combination is valid?",
    "answers": [
      {"text": "try-except-finally", "correct": true},
      {"text": "try-finally-except", "correct": false},
      {"text": "finally-try-except", "correct": false},
      {"text": "except-try-finally", "correct": false}
    ]
  },
  {
    "question": "Which statement is correct about multiple excepts?",
    "answers": [
      {"text": "They are checked top to bottom", "correct": true},
      {"text": "They run all at once", "correct": false},
      {"text": "Only last except works", "correct": false},
      {"text": "Order doesn’t matter", "correct": false}
    ]
  },
  {
    "question": "Which exception group includes OverflowError, ZeroDivisionError, FloatingPointError?",
    "answers": [
      {"text": "ArithmeticError", "correct": true},
      {"text": "RuntimeError", "correct": false},
      {"text": "ValueError", "correct": false},
      {"text": "SystemError", "correct": false}
    ]
  },
  {
    "question": "What happens if raise is used without specifying an exception?",
    "answers": [
      {"text": "Re-raises the last exception", "correct": true},
      {"text": "Raises Exception()", "correct": false},
      {"text": "Raises SyntaxError", "correct": false},
      {"text": "Does nothing", "correct": false}
    ]
  },
  {
    "question": "Which exception is raised if int('') is called?",
    "answers": [
      {"text": "ValueError", "correct": true},
      {"text": "TypeError", "correct": false},
      {"text": "SyntaxError", "correct": false},
      {"text": "RuntimeError", "correct": false}
    ]
  },
  {
    "question": "What is the output of try: pass finally: print('end')?",
    "answers": [
      {"text": "end", "correct": true},
      {"text": "nothing", "correct": false},
      {"text": "error", "correct": false},
      {"text": "None", "correct": false}
    ]
  },
  {
    "question": "Which of the following cannot be caught using except?",
    "answers": [
      {"text": "SystemExit", "correct": false},
      {"text": "KeyboardInterrupt", "correct": false},
      {"text": "GeneratorExit", "correct": false},
      {"text": "All can be caught but not recommended", "correct": true}
    ]
  },
  {
    "question": "Which exception is raised when function returns wrong type?",
    "answers": [
      {"text": "TypeError", "correct": true},
      {"text": "ValueError", "correct": false},
      {"text": "RuntimeError", "correct": false},
      {"text": "AssertionError", "correct": false}
    ]
  },
  {
    "question": "Which statement best describes exception handling?",
    "answers": [
      {"text": "It prevents program from crashing due to errors", "correct": true},
      {"text": "It ignores all errors", "correct": false},
      {"text": "It stops execution immediately", "correct": false},
      {"text": "It logs but never handles errors", "correct": false}
    ]
  }
],
modules: [
  {
    "question": "Which keyword is used to include a module in Python?",
    "answers": [
      {"text": "include", "correct": false},
      {"text": "require", "correct": false},
      {"text": "import", "correct": true},
      {"text": "using", "correct": false}
    ]
  },
  {
    "question": "Which function tells you all names defined in a module?",
    "answers": [
      {"text": "dir()", "correct": true},
      {"text": "list()", "correct": false},
      {"text": "globals()", "correct": false},
      {"text": "locals()", "correct": false}
    ]
  },
  {
    "question": "What is the file extension of Python modules?",
    "answers": [
      {"text": ".py", "correct": true},
      {"text": ".pym", "correct": false},
      {"text": ".mod", "correct": false},
      {"text": ".pkg", "correct": false}
    ]
  },
  {
    "question": "What is a package in Python?",
    "answers": [
      {"text": "A directory containing __init__.py file", "correct": true},
      {"text": "A single .py file", "correct": false},
      {"text": "Only built-in libraries", "correct": false},
      {"text": "A compiled file", "correct": false}
    ]
  },
  {
    "question": "Which symbol is used for relative imports?",
    "answers": [
      {"text": ".", "correct": true},
      {"text": ":", "correct": false},
      {"text": "/", "correct": false},
      {"text": "#", "correct": false}
    ]
  },
  {
    "question": "Which function gives the search path for modules?",
    "answers": [
      {"text": "sys.path", "correct": true},
      {"text": "os.environ", "correct": false},
      {"text": "dir()", "correct": false},
      {"text": "pathlib.Path()", "correct": false}
    ]
  },
  {
    "question": "How do you import only sqrt from math?",
    "answers": [
      {"text": "import math.sqrt", "correct": false},
      {"text": "from math import sqrt", "correct": true},
      {"text": "math import sqrt", "correct": false},
      {"text": "require math.sqrt", "correct": false}
    ]
  },
  {
    "question": "Which keyword allows renaming modules while importing?",
    "answers": [
      {"text": "as", "correct": true},
      {"text": "with", "correct": false},
      {"text": "alias", "correct": false},
      {"text": "rename", "correct": false}
    ]
  },
  {
    "question": "Which module is used for working with JSON in Python?",
    "answers": [
      {"text": "json", "correct": true},
      {"text": "pickle", "correct": false},
      {"text": "marshal", "correct": false},
      {"text": "config", "correct": false}
    ]
  },
  {
    "question": "Which module provides date and time functions?",
    "answers": [
      {"text": "datetime", "correct": true},
      {"text": "time", "correct": false},
      {"text": "calendar", "correct": false},
      {"text": "date", "correct": false}
    ]
  },
  {
    "question": "What is the role of __init__.py in a package?",
    "answers": [
      {"text": "Indicates the directory is a package", "correct": true},
      {"text": "Stores configuration", "correct": false},
      {"text": "Compiles code", "correct": false},
      {"text": "Deletes cache", "correct": false}
    ]
  },
  {
    "question": "Which command installs third-party packages?",
    "answers": [
      {"text": "pip install", "correct": true},
      {"text": "python install", "correct": false},
      {"text": "setup install", "correct": false},
      {"text": "module add", "correct": false}
    ]
  },
  {
    "question": "Which module provides random number generation?",
    "answers": [
      {"text": "random", "correct": true},
      {"text": "math", "correct": false},
      {"text": "statistics", "correct": false},
      {"text": "os", "correct": false}
    ]
  },
  {
    "question": "Which module is used for regular expressions?",
    "answers": [
      {"text": "re", "correct": true},
      {"text": "regex", "correct": false},
      {"text": "pattern", "correct": false},
      {"text": "string", "correct": false}
    ]
  },
  {
    "question": "Which module provides operating system functions?",
    "answers": [
      {"text": "os", "correct": true},
      {"text": "sys", "correct": false},
      {"text": "platform", "correct": false},
      {"text": "subprocess", "correct": false}
    ]
  },
  {
    "question": "Which function reloads a module in Python?",
    "answers": [
      {"text": "importlib.reload()", "correct": true},
      {"text": "sys.reload()", "correct": false},
      {"text": "reload()", "correct": false},
      {"text": "os.reload()", "correct": false}
    ]
  },
  {
    "question": "Which statement imports all functions from math?",
    "answers": [
      {"text": "from math import *", "correct": true},
      {"text": "import all math", "correct": false},
      {"text": "import math.all", "correct": false},
      {"text": "from math *", "correct": false}
    ]
  },
  {
    "question": "Which module provides system-specific parameters?",
    "answers": [
      {"text": "sys", "correct": true},
      {"text": "os", "correct": false},
      {"text": "platform", "correct": false},
      {"text": "shutil", "correct": false}
    ]
  },
  {
    "question": "Which function shows documentation of a module?",
    "answers": [
      {"text": "help()", "correct": true},
      {"text": "doc()", "correct": false},
      {"text": "manual()", "correct": false},
      {"text": "info()", "correct": false}
    ]
  },
  {
    "question": "Which module is used for serializing Python objects?",
    "answers": [
      {"text": "pickle", "correct": true},
      {"text": "json", "correct": false},
      {"text": "marshal", "correct": false},
      {"text": "shelve", "correct": false}
    ]
  },
  {
    "question": "Which module gives information about the Python interpreter?",
    "answers": [
      {"text": "platform", "correct": true},
      {"text": "sys", "correct": false},
      {"text": "os", "correct": false},
      {"text": "info", "correct": false}
    ]
  },
  {
    "question": "Which function checks if a module is already loaded?",
    "answers": [
      {"text": "'module_name' in sys.modules", "correct": true},
      {"text": "hasattr(module)", "correct": false},
      {"text": "exists(module)", "correct": false},
      {"text": "dir(module)", "correct": false}
    ]
  },
  {
    "question": "Which package manager is most commonly used in Python?",
    "answers": [
      {"text": "pip", "correct": true},
      {"text": "npm", "correct": false},
      {"text": "conda", "correct": false},
      {"text": "brew", "correct": false}
    ]
  },
  {
    "question": "Which module is used to create temporary files?",
    "answers": [
      {"text": "tempfile", "correct": true},
      {"text": "os", "correct": false},
      {"text": "shutil", "correct": false},
      {"text": "sys", "correct": false}
    ]
  },
  {
    "question": "Which module helps in copying and moving files?",
    "answers": [
      {"text": "shutil", "correct": true},
      {"text": "os", "correct": false},
      {"text": "pathlib", "correct": false},
      {"text": "sys", "correct": false}
    ]
  },
  {
    "question": "Which module is used to compress and extract files?",
    "answers": [
      {"text": "zipfile", "correct": true},
      {"text": "gzip", "correct": false},
      {"text": "tarfile", "correct": false},
      {"text": "archive", "correct": false}
    ]
  },
  {
    "question": "Which function returns the current working directory?",
    "answers": [
      {"text": "os.getcwd()", "correct": true},
      {"text": "os.path()", "correct": false},
      {"text": "sys.path()", "correct": false},
      {"text": "getcwd()", "correct": false}
    ]
  },
  {
    "question": "Which module is used for command-line arguments?",
    "answers": [
      {"text": "argparse", "correct": true},
      {"text": "sys", "correct": false},
      {"text": "os", "correct": false},
      {"text": "cli", "correct": false}
    ]
  },
  {
    "question": "Which statement imports a module from the parent package?",
    "answers": [
      {"text": "from .. import module", "correct": true},
      {"text": "import ../module", "correct": false},
      {"text": "from parent import module", "correct": false},
      {"text": "require('../module')", "correct": false}
    ]
  },
  {
    "question": "Which module is used to access environment variables?",
    "answers": [
      {"text": "os", "correct": true},
      {"text": "sys", "correct": false},
      {"text": "platform", "correct": false},
      {"text": "env", "correct": false}
    ]
  },
  {
    "question": "Which package allows installation from requirements.txt?",
    "answers": [
      {"text": "pip", "correct": true},
      {"text": "setuptools", "correct": false},
      {"text": "conda", "correct": false},
      {"text": "wheel", "correct": false}
    ]
  },
  {
    "question": "Which module is used for working with CSV files?",
    "answers": [
      {"text": "csv", "correct": true},
      {"text": "file", "correct": false},
      {"text": "data", "correct": false},
      {"text": "excel", "correct": false}
    ]
  },
  {
    "question": "Which module provides hashing algorithms like SHA and MD5?",
    "answers": [
      {"text": "hashlib", "correct": true},
      {"text": "crypt", "correct": false},
      {"text": "secure", "correct": false},
      {"text": "encode", "correct": false}
    ]
  },
  {
    "question": "Which built-in variable shows the name of the module?",
    "answers": [
      {"text": "__name__", "correct": true},
      {"text": "__module__", "correct": false},
      {"text": "__file__", "correct": false},
      {"text": "__path__", "correct": false}
    ]
  },
  {
    "question": "What is __all__ used for in modules?",
    "answers": [
      {"text": "Defines public symbols exported on import *", "correct": true},
      {"text": "Defines module path", "correct": false},
      {"text": "Defines dependencies", "correct": false},
      {"text": "Defines main function", "correct": false}
    ]
  },
  {
    "question": "Which tool creates Python package distributions?",
    "answers": [
      {"text": "setuptools", "correct": true},
      {"text": "pip", "correct": false},
      {"text": "wheel", "correct": false},
      {"text": "tarfile", "correct": false}
    ]
  },
  {
    "question": "Which module is used for XML parsing?",
    "answers": [
      {"text": "xml.etree.ElementTree", "correct": true},
      {"text": "xmlparser", "correct": false},
      {"text": "xml", "correct": false},
      {"text": "domxml", "correct": false}
    ]
  },
  {
    "question": "Which module is used for unit testing?",
    "answers": [
      {"text": "unittest", "correct": true},
      {"text": "pytest", "correct": false},
      {"text": "doctest", "correct": false},
      {"text": "testcase", "correct": false}
    ]
  },
  {
    "question": "Which module allows JSON pretty printing?",
    "answers": [
      {"text": "json.dumps(..., indent=4)", "correct": true},
      {"text": "pickle.dumps(..., pretty=True)", "correct": false},
      {"text": "marshal.dumps(..., format=True)", "correct": false},
      {"text": "sys.dumps(..., indent=4)", "correct": false}
    ]
  },
  {
    "question": "Which module is used for HTTP requests?",
    "answers": [
      {"text": "requests", "correct": true},
      {"text": "urllib", "correct": false},
      {"text": "http", "correct": false},
      {"text": "socket", "correct": false}
    ]
  },
  {
    "question": "Which module allows running Python code dynamically?",
    "answers": [
      {"text": "importlib", "correct": true},
      {"text": "exec", "correct": false},
      {"text": "os.system", "correct": false},
      {"text": "subprocess", "correct": false}
    ]
  },
  {
    "question": "Which package helps in creating virtual environments?",
    "answers": [
      {"text": "venv", "correct": true},
      {"text": "virtual", "correct": false},
      {"text": "envsetup", "correct": false},
      {"text": "pkg", "correct": false}
    ]
  },
  {
    "question": "Which command upgrades pip itself?",
    "answers": [
      {"text": "python -m pip install --upgrade pip", "correct": true},
      {"text": "pip upgrade", "correct": false},
      {"text": "update pip", "correct": false},
      {"text": "pip --update", "correct": false}
    ]
  },
  {
    "question": "Which function tells the file path of a module?",
    "answers": [
      {"text": "module.__file__", "correct": true},
      {"text": "module.__path__", "correct": false},
      {"text": "sys.path()", "correct": false},
      {"text": "os.path()", "correct": false}
    ]
  },
  {
    "question": "Which tool is used to freeze Python apps into executables?",
    "answers": [
      {"text": "PyInstaller", "correct": true},
      {"text": "pip", "correct": false},
      {"text": "venv", "correct": false},
      {"text": "wheel", "correct": false}
    ]
  },
  {
    "question": "Which module is used for multi-threading?",
    "answers": [
      {"text": "threading", "correct": true},
      {"text": "multiprocessing", "correct": false},
      {"text": "asyncio", "correct": false},
      {"text": "concurrent", "correct": false}
    ]
  },
  {
    "question": "Which module helps measure execution time?",
    "answers": [
      {"text": "timeit", "correct": true},
      {"text": "time", "correct": false},
      {"text": "datetime", "correct": false},
      {"text": "perf", "correct": false}
    ]
  },
    {
    "question": "Which module is used for asynchronous programming in Python?",
    "answers": [
      {"text": "asyncio", "correct": true},
      {"text": "threading", "correct": false},
      {"text": "multiprocessing", "correct": false},
      {"text": "concurrent", "correct": false}
    ]
  },
  {
    "question": "Which built-in function can be used to dynamically import a module by name?",
    "answers": [
      {"text": "__import__()", "correct": true},
      {"text": "import()", "correct": false},
      {"text": "load_module()", "correct": false},
      {"text": "require()", "correct": false}
    ]
  },
  {
    "question": "Which module is used for working with command-line options and arguments in older Python versions?",
    "answers": [
      {"text": "optparse", "correct": true},
      {"text": "argparse", "correct": false},
      {"text": "sys.argv", "correct": false},
      {"text": "click", "correct": false}
    ]
  }
]
};
