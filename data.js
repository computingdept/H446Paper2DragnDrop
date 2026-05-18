const TASKS = [
  {
    year:"2025", paper:"H446/02 June 2025", q:"Q1(c)", topic:"Quick sort recursion", pdf:"pdfs/H44602_Algorithms_Programming_June_2025.pdf",
    title:"Identify the recursive quick sort calls",
    context:"The quick sort algorithm is split into partition() and quickSort(). Students need to recognise that recursion happens when a function calls itself, not when a different helper function is called.",
    code:`function quickSort(array, low, high)\n    if low < high then\n        partitionIndex = [[blank1]](array, low, high)\n        [[blank2]](array, low, partitionIndex - 1)\n        [[blank3]](array, partitionIndex + 1, high)\n    endif\nendfunction`,
    blanks:["partition","quickSort","quickSort"],
    tiles:["partition","quickSort","mergeSort","binarySearch","array[high]","return"],
    explanation:"partition() rearranges items around the pivot. quickSort() is recursive because it calls quickSort() again on the left and right sublists.",
    fact:"OCR H446 expects students to identify recursive calls and the base condition. Here, the base condition is when low is no longer less than high."
  },
  {
    year:"2025", paper:"H446/02 June 2025", q:"Q3(b)", topic:"Stack push", pdf:"pdfs/H44602_Algorithms_Programming_June_2025.pdf",
    title:"Complete a stack push() function",
    context:"The stack is stored in a 0-based array of 20 elements. The pointer stores the index of the current top item. A full stack therefore has pointer value 19.",
    code:`function push(data)\n    if pointer == [[blank1]] then\n        return false\n    else\n        pointer = [[blank2]]\n        theStack[pointer] = [[blank3]]\n        [[blank4]]\n    endif\nendfunction`,
    blanks:["19","pointer + 1","data","return true"],
    tiles:["19","20","pointer + 1","pointer - 1","data","theStack","return true","return false"],
    explanation:"Because the array has indexes 0 to 19, pointer == 19 means full. To push, increment the pointer, store the new data, then return true.",
    fact:"Stack push adds to the top of the stack. Pop removes from the top. This is LIFO: last in, first out."
  },
  {
    year:"2025", paper:"H446/02 June 2025", q:"Q3(c)", topic:"Stack pop", pdf:"pdfs/H44602_Algorithms_Programming_June_2025.pdf",
    title:"Complete a stack pop() function",
    context:"A pointer value of -1 means the stack is empty. The pop() function should return false if no data is available; otherwise it returns the top item and moves the pointer down.",
    code:`function pop()\n    if pointer == [[blank1]] then\n        return [[blank2]]\n    else\n        dataToReturn = theStack[[blank3]]\n        pointer = [[blank4]]\n        return dataToReturn\n    endif\nendfunction`,
    blanks:["-1","false","[pointer]","pointer - 1"],
    tiles:["-1","0","false","true","[pointer]","[pointer + 1]","pointer - 1","pointer + 1"],
    explanation:"Check for empty first. If not empty, read the item at the current pointer, decrement the pointer, then return the stored value.",
    fact:"A common exam error is decrementing the pointer after a return statement. Code after return will not run."
  },
  {
    year:"2025", paper:"H446/02 June 2025", q:"Q6(d)", topic:"Debugging array counting code", pdf:"pdfs/H44602_Algorithms_Programming_June_2025.pdf",
    title:"Fix errors in a 2D counting array algorithm",
    context:"The algorithm counts how many times each number appears in myArray. The checked array stores pairs: the number found and the count. Several lines contain common indexing and logic errors.",
    code:`numbersFound = [[blank1]]\nfor x = 0 to myArray.length [[blank2]]\n    found = false\n    for y = 0 to checked.length [[blank3]]\n        if checked[y,0] == myArray[[blank4]] then\n            checked[y,1] = checked[y,1] + 1\n            found = true\n        endif\n    next y\n    if found == [[blank5]] then\n        checked[numbersFound,0] = myArray[x]\n        checked[numbersFound,1] = [[blank6]]\n        numbersFound = numbersFound + 1\n    endif\nnext x`,
    blanks:["0","- 1","- 1","[x]","false","1"],
    tiles:["0","1","- 1","+ 1","[x]","[y]","false","true","1","0"],
    explanation:"The first unused row is index 0. Loops must stop at length - 1. Compare checked values with myArray[x], not myArray[y]. A new number is added when found is false, and its first count is 1.",
    fact:"OCR often tests off-by-one errors and wrong-index errors in array algorithms."
  },
  {
    year:"2025", paper:"H446/02 June 2025", q:"Q8(c)", topic:"Linked list traversal", pdf:"pdfs/H44602_Algorithms_Programming_June_2025.pdf",
    title:"Complete outputList() for a linked list",
    context:"The linkedList object stores a headNode. To output the list, the method starts at headNode, repeatedly reads each node value, then follows the nextNode pointer until null.",
    code:`function outputList()\n    returnValue = ""\n    start = [[blank1]]\n    while start [[blank2]] null\n        returnValue = returnValue + start.[[blank3]]() + " "\n        start = start.[[blank4]]()\n    endwhile\n    return [[blank5]]\nendfunction`,
    blanks:["headNode","!=","getValue","getNextNode","returnValue"],
    tiles:["headNode","null","!=","==","getValue","setValue","getNextNode","returnValue","start"],
    explanation:"Traversal starts at the head node. While the current node is not null, read its value and then move to the next node.",
    fact:"Linked lists do not use direct indexing for traversal; they follow pointer links from node to node."
  },
  {
    year:"2024", paper:"H446/02 June 2024", q:"Q1(b)", topic:"Rewrite for loop as while loop", pdf:"pdfs/H44602_Algorithms_Programming_June_2024.pdf",
    title:"Rewrite a for loop using a while loop",
    context:"The original function builds one string from all words in a global array. The while loop version must initialise a counter, test the counter, increment inside the loop, then return after the loop.",
    code:`function useWords(numberOfWords : byVal)\n    contents = ""\n    count = [[blank1]]\n    while count < [[blank2]]\n        contents = contents + words[count] + " "\n        count = [[blank3]]\n    endwhile\n    return [[blank4]]\nendfunction`,
    blanks:["0","numberOfWords","count + 1","contents"],
    tiles:["0","1","numberOfWords","numberOfWords - 1","count + 1","count - 1","contents","words"],
    explanation:"The counter starts at 0 because arrays are indexed from 0. The loop runs while count is less than numberOfWords. The return must be after the loop.",
    fact:"A common H446 error is placing return inside the loop, which stops the function after only one item."
  },
  {
    year:"2024", paper:"H446/02 June 2024", q:"Q3(b)", topic:"Bubble sort", pdf:"pdfs/H44602_Algorithms_Programming_June_2024.pdf",
    title:"Complete a bubble sort swap", context:"The bubble sort compares neighbouring items and swaps them if they are in the wrong order. A temporary variable is needed so one value is not overwritten.",
    code:`arrayLength = [[blank1]]\ntempValue = 0\ndo\n    flag = false\n    for y = 0 to arrayLength - [[blank2]]\n        if numberArray[y] > numberArray[y + 1] then\n            [[blank3]] = numberArray[y]\n            numberArray[[blank4]]] = numberArray[y + 1]\n            numberArray[y + 1] = [[blank5]]\n            flag = true\n        endif\n    next y\nuntil flag == false`,
    blanks:["numberArray.length","2","tempValue","y","tempValue"],
    tiles:["numberArray.length","50","1","2","tempValue","y","y + 1","numberArray[y]"],
    explanation:"The temporary variable keeps the first value safe while the second value is copied into its place. The loop stops at arrayLength - 2 because it also accesses y + 1.",
    fact:"Bubble sort with a flag can stop early if no swaps are made in a pass."
  },
  {
    year:"2024", paper:"H446/02 June 2024", q:"Q8(b)", topic:"Stack object pop", pdf:"pdfs/H44602_Algorithms_Programming_June_2024.pdf",
    title:"Complete pop() in an OOP stack", context:"The stack object has a private array and pointerValue. In this version, pointerValue points to the next free space, so an empty stack has pointerValue 0.",
    code:`public function pop()\n    if pointerValue == [[blank1]] then\n        return [[blank2]]\n    else\n        pointerValue = pointerValue [[blank3]]\n        returnValue = stackArray[[blank4]]\n        return [[blank5]]\n    endif\nendfunction`,
    blanks:["0","-1","- 1","[pointerValue]","returnValue"],
    tiles:["0","-1","100","- 1","+ 1","[pointerValue]","[pointerValue - 1]","returnValue"],
    explanation:"Because pointerValue is the next free space, the top item is one position before it. Decrement first, then read stackArray[pointerValue].",
    fact:"Check exactly what the pointer stores: top item, or next free space. OCR questions use both versions."
  },
  {
    year:"2024", paper:"H446/02 June 2024", q:"Q8(b)", topic:"Push until full", pdf:"pdfs/H44602_Algorithms_Programming_June_2024.pdf",
    title:"Use push() until the stack is full", context:"The main program repeatedly asks the user for a number and pushes it onto mathsStack. The push method returns true if successful and false if the stack is full.",
    code:`returnValue = true\nwhile returnValue == [[blank1]]\n    returnValue = mathsStack.[[blank2]](input("Enter Number"))\n    if returnValue == [[blank3]] then\n        [[blank4]]("Stack full")\n    endif\nendwhile`,
    blanks:["true","push","false","print"],
    tiles:["true","false","push","pop","print","return","mathsStack","input"],
    explanation:"Keep looping while the last push succeeded. When push returns false, output a stack full message.",
    fact:"A function return value can control program flow. Here the Boolean return from push() controls the loop."
  },
  {
    year:"2024", paper:"H446/02 June 2024", q:"Q8(b)", topic:"Pop and total values", pdf:"pdfs/H44602_Algorithms_Programming_June_2024.pdf",
    title:"Remove up to 20 items and total them", context:"The main program must pop values from mathsStack, add each real value to a running total, print the total each time, and stop if either 20 items have been removed or the stack is empty.",
    code:`total = [[blank1]]\nquantity = 0\nreturnValue = 0\nwhile quantity < [[blank2]] and returnValue != [[blank3]]\n    returnValue = mathsStack.[[blank4]]()\n    if returnValue != -1 then\n        quantity = quantity + 1\n        total = total + [[blank5]]\n        print(total)\n    endif\nendwhile`,
    blanks:["0","20","-1","pop","returnValue"],
    tiles:["0","20","-1","pop","push","returnValue","quantity","total"],
    explanation:"Initialise the total. Keep looping while fewer than 20 items have been removed and the last pop was not -1. Add only real popped values.",
    fact:"Sentinel values such as -1 are often used to show an unsuccessful operation, such as popping from an empty stack."
  },
  {
    year:"2023", paper:"H446/02 June 2023", q:"Q3(e)", topic:"Linked list search", pdf:"pdfs/H44602_Algorithms_Programming_June_2023.pdf",
    title:"Complete findNode() for a linked list", context:"The linked list is stored in an array of records. Each record has data and pointer. The function follows pointers from the head until it finds the value or reaches NULL.",
    code:`function findNode(toFind, headPointer, linkedList)\n    currentNode = [[blank1]]\n    while(currentNode != [[blank2]])\n        if linkedList[currentNode].[[blank3]] == toFind then\n            return currentNode\n        else\n            currentNode = linkedList[[blank4]]].pointer\n        endif\n    endwhile\n    return [[blank5]]\nendfunction`,
    blanks:["headPointer","NULL","data","currentNode","-1"],
    tiles:["headPointer","freeListPointer","NULL","data","pointer","currentNode","toFind","-1"],
    explanation:"Start at the head pointer. While the current node is not NULL, compare its data. If not found, follow its pointer to the next node. Return -1 if the loop ends.",
    fact:"In a linked list, NULL means there is no next node, so it marks the end of the list."
  },
  {
    year:"2023", paper:"H446/02 June 2023", q:"Q6", topic:"Octal conversion algorithm", pdf:"pdfs/H44602_Algorithms_Programming_June_2023.pdf",
    title:"Build an octal conversion loop", context:"To convert denary to octal, repeatedly divide by 8. Store the remainder each time and place it at the front of the output string so the final octal number is in the correct order.",
    code:`number = input("Enter a number")\nendResult = ""\nwhile number != [[blank1]]\n    remainder = number [[blank2]] 8\n    number = number [[blank3]] 8\n    endResult = str(remainder) + [[blank4]]\nendwhile\nprint([[blank5]])`,
    blanks:["0","MOD","DIV","endResult","endResult"],
    tiles:["0","1","MOD","DIV","/","endResult","remainder","number"],
    explanation:"MOD gives the remainder. DIV gives integer division for the next loop. The remainder is added before the current string so the result is reversed into the correct order.",
    fact:"OCR pseudocode uses MOD for remainder and DIV for integer division."
  },
  {
    year:"2023", paper:"H446/02 June 2023", q:"Q9(b)", topic:"OOP constructor", pdf:"pdfs/H44602_Algorithms_Programming_June_2023.pdf",
    title:"Complete a Treasure class constructor", context:"The Treasure class has private attributes value and level. The constructor accepts a value and level and assigns them to the attributes.",
    code:`class Treasure\n    private value\n    private level\n\n    public procedure new(valueP, levelP)\n        value = [[blank1]]\n        level = [[blank2]]\n    endprocedure\nendclass`,
    blanks:["valueP","levelP"],
    tiles:["valueP","levelP","value","level","new Treasure","return"],
    explanation:"The constructor copies each parameter into the matching private attribute. The attributes should not be replaced with fixed values here.",
    fact:"A constructor initialises a new object. Getter methods can later return private attribute values safely."
  },
  {
    year:"2023", paper:"H446/02 June 2023", q:"Q9(c)", topic:"2D array of objects", pdf:"pdfs/H44602_Algorithms_Programming_June_2023.pdf",
    title:"Complete a Board constructor", context:"The Board constructor initialises a 10 by 20 grid. Each grid position should start with an empty Treasure object: value -1 and level as an empty string.",
    code:`public procedure new()\n    for row = [[blank1]] to 9\n        for column = 0 to [[blank2]]\n            [[blank3]][row, column] = new Treasure([[blank4]], "")\n        next [[blank5]]\n    next row\nendprocedure`,
    blanks:["0","19","grid","-1","column"],
    tiles:["0","1","19","20","grid","road","-1","0","column","row"],
    explanation:"Rows run 0 to 9 and columns run 0 to 19. The grid element is set to a new empty Treasure object. The inner loop ends with next column.",
    fact:"For an array with 20 columns, the final index is 19 because indexing starts at 0."
  },
  {
    year:"2023", paper:"H446/02 June 2023", q:"Q9(d)", topic:"Use get methods", pdf:"pdfs/H44602_Algorithms_Programming_June_2023.pdf",
    title:"Complete guessGrid() using getters", context:"The procedure receives a Board object, asks for coordinates, gets the Treasure object at that position, then checks whether its level is an empty string.",
    code:`procedure guessGrid(gameBoard)\n    rCoord = input("Enter row")\n    cCoord = input("Enter column")\n    treasureItem = gameBoard.[[blank1]](rCoord, cCoord)\n    if treasureItem.[[blank2]]() == "" then\n        print("No treasure")\n    else\n        print("Level", treasureItem.getLevel(), "Value", treasureItem.[[blank3]]())\n    endif\nendprocedure`,
    blanks:["getGridItem","getLevel","getValue"],
    tiles:["getGridItem","setGridItem","getLevel","getValue","grid","value"],
    explanation:"Use the Board getGridItem method to retrieve the object. Then use the Treasure getLevel and getValue methods rather than accessing private attributes directly.",
    fact:"Encapsulation means private attributes should be accessed through public methods."
  },
  {
    year:"2022", paper:"H446/02 June 2022", q:"Q1(c)", topic:"While loop", pdf:"pdfs/H44602_Algorithms_Programming_June_2022.pdf",
    title:"Rewrite a for loop as a while loop", context:"The original code prints c * a for c values from 1 to a. In the while loop, c must be initialised before the loop and incremented inside the loop.",
    code:`c = [[blank1]]\nwhile c <= [[blank2]]\n    print(c * a)\n    c = [[blank3]]\nendwhile`,
    blanks:["1","a","c + 1"],
    tiles:["0","1","a","a - 1","c + 1","c - 1","print","while"],
    explanation:"The for loop started at 1 and ended at a, so the while loop must do the same. The counter must increase each time to avoid an infinite loop.",
    fact:"A while loop checks its condition before each iteration. A do loop checks the condition at the end."
  },
  {
    year:"2022", paper:"H446/02 June 2022", q:"Q5(b)", topic:"Stack push", pdf:"pdfs/H44602_Algorithms_Programming_June_2022.pdf",
    title:"Complete push() for topStack", context:"The stack is stored in numbers. topStack stores the index of the next free space. The array has 100 elements, so topStack must not reach 100 before pushing.",
    code:`function push([[blank1]])\n    if [[blank2]] != 100 then\n        numbers[[blank3]]] = dataValue\n        topStack = topStack + [[blank4]]\n        return true\n    else\n        return false\n    endif\nendfunction`,
    blanks:["dataValue","topStack","topStack","1"],
    tiles:["dataValue","topStack","numbers","1","0","100","return true","return false"],
    explanation:"The parameter is dataValue. If topStack is not 100, store dataValue at numbers[topStack], then increment topStack.",
    fact:"When a pointer stores the next free space, push stores first and increments after."
  },
  {
    year:"2022", paper:"H446/02 June 2022", q:"Q5(c)", topic:"Use function return value", pdf:"pdfs/H44602_Algorithms_Programming_June_2022.pdf",
    title:"Call push(15) and output a message", context:"The push function returns true if the value was added and false if the stack was full. The main program should use that return value in selection.",
    code:`added = [[blank1]](15)\nif added == [[blank2]] then\n    print("Added")\nelse\n    print("[[blank3]]")\nendif`,
    blanks:["push","true","Not Added"],
    tiles:["push","pop","true","false","Added","Not Added","return","print"],
    explanation:"Call push once and store its Boolean result. If the result is true, print Added; otherwise print Not Added.",
    fact:"Do not call push twice in this type of question, because that would attempt to add the value twice."
  },
  {
    year:"2022", paper:"H446/02 June 2022", q:"Q9(c)", topic:"Character constructor", pdf:"pdfs/H44602_Algorithms_Programming_June_2022.pdf",
    title:"Complete a Character constructor", context:"The Character constructor receives only the name. It sets experience and roadPosition to 0 and money to 5.",
    code:`public procedure new(pName)\n    name = [[blank1]]\n    experience = [[blank2]]\n    roadPosition = [[blank3]]\n    money = [[blank4]]\nendprocedure`,
    blanks:["pName","0","0","5"],
    tiles:["pName","name","0","5","10","money","roadPosition"],
    explanation:"Only the name is passed in. The other attributes are initial values set by the constructor.",
    fact:"A constructor does not always need a parameter for every attribute. Some attributes can use default starting values."
  },
  {
    year:"2022", paper:"H446/02 June 2022", q:"Q9(c)", topic:"updateValues method", pdf:"pdfs/H44602_Algorithms_Programming_June_2022.pdf",
    title:"Complete updateValues()", context:"A prize type and value are passed in. If the type is money, update money. If the type is experience, update experience. Other types should make no change.",
    code:`public procedure updateValues(pType, pValue)\n    if pType == "[[blank1]]" then\n        money = money + [[blank2]]\n    elseif pType == "[[blank3]]" then\n        experience = experience + [[blank4]]\n    endif\nendprocedure`,
    blanks:["money","pValue","experience","pValue"],
    tiles:["money","experience","pValue","pType","value","name","else"],
    explanation:"The method compares the type string. The same numeric value parameter is added to either money or experience.",
    fact:"Use elseif rather than two unrelated if statements when only one branch should run."
  },
  {
    year:"2022", paper:"H446/02 June 2022", q:"Q9(d)", topic:"Game loop using objects", pdf:"pdfs/H44602_Algorithms_Programming_June_2022.pdf",
    title:"Complete the road game main loop", context:"The algorithm creates a Character named Jamal, moves along a 50-space road, checks for a prize, updates the character, and prints updated values.",
    code:`character1 = new [[blank1]]("Jamal")\nnewPosition = 0\nwhile newPosition < [[blank2]]\n    move = random(1, 4)\n    character1.changePosition(move)\n    newPosition = character1.getRoadPosition()\n    if newPosition < 50 and road[[blank3]]] != null then\n        prizeType = road[newPosition].getType()\n        valueAmount = road[newPosition].getValue()\n        character1.updateValues([[blank4]], valueAmount)\n        print("Money =", character1.getMoney(), "experience =", character1.[[blank5]]())\n    endif\n[[blank6]]\nprint("You reached the end of the road")`,
    blanks:["Character","50","newPosition","prizeType","getExperience","endwhile"],
    tiles:["Character","Prize","50","49","newPosition","position","prizeType","valueAmount","getExperience","getMoney","endif","endwhile"],
    explanation:"The loop runs while the position is below 50. The road is indexed by the new position. The prize type and value are passed to updateValues, and the loop closes with endwhile.",
    fact:"Object method calls usually follow the pattern object.method(parameters)."
  },
  {
    year:"2022", paper:"H446/02 June 2022", q:"Q9(e)", topic:"Debug displayRoad()", pdf:"pdfs/H44602_Algorithms_Programming_June_2022.pdf",
    title:"Fix errors in displayRoad()", context:"The procedure should output each road space from 0 to 49. If empty, it prints empty; otherwise it prints the prize name.",
    code:`procedure displayRoad()\n    for x = 0 to [[blank1]]\n        print("Space", [[blank2]])\n        if road[x] == null then\n            print("empty")\n        [[blank3]]\n            print(road[x].[[blank4]]())\n        endif\n    next x\nendprocedure`,
    blanks:["49","x","else","getName"],
    tiles:["49","50","60","x","y","else","elseif","getName","getValue"],
    explanation:"The road has positions 0 to 49. Print x, not y. Use else for the non-empty case. The requirement is to print the prize name, not its value.",
    fact:"Debugging questions often combine off-by-one errors, wrong identifiers and wrong method calls."
  }
];
