export const DSA_TOPIC_LIBRARY = {
  'Basic Programming': ['Basic Programming','Operators','Conditional Statements','Loops','Functions','Recursion','Number Problems','Pattern Problems'],
  'Arrays': ['Array Basics','Searching','Sorting','Two Pointers','Sliding Window','Prefix Sum',"Kadane's Algorithm",'Binary Search'],
  'Strings': ['String Manipulation','String Searching','Palindrome Problems','Anagrams','Pattern Matching'],
  'Linked Lists': ['Singly Linked List','Doubly Linked List','Circular Linked List','Reversal','Cycle Detection','Merge Linked Lists'],
  'Stacks and Queues': ['Stack','Queue','Circular Queue','Monotonic Stack','Priority Queue'],
  'Hashing': ['Hash Maps','Hash Sets','Frequency Counting','Hashing Techniques'],
  'Trees': ['Binary Trees','Binary Search Trees','Tree Traversal','Lowest Common Ancestor','AVL Trees','Segment Trees'],
  'Graphs': ['Graph Representation','BFS','DFS','Shortest Path',"Dijkstra's Algorithm",'Topological Sorting','Minimum Spanning Tree'],
  'Dynamic Programming': ['Introduction to DP','Memoization','Tabulation','Knapsack','Longest Common Subsequence','Longest Increasing Subsequence'],
  'Other Important Topics': ['Greedy Algorithms','Backtracking','Bit Manipulation','Trie','Heap','Matrix','Mathematical Algorithms','Advanced Algorithms']
};

const LEETCODE_LINKS = {
  'Two Sum': 'https://leetcode.com/problems/two-sum/',
  'Valid Parentheses': 'https://leetcode.com/problems/valid-parentheses/',
  'Best Time to Buy and Sell Stock': 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock/',
  'Maximum Subarray': 'https://leetcode.com/problems/maximum-subarray/',
  'Merge Two Sorted Lists': 'https://leetcode.com/problems/merge-two-sorted-lists/',
  'Linked List Cycle': 'https://leetcode.com/problems/linked-list-cycle/',
  'Invert Binary Tree': 'https://leetcode.com/problems/invert-binary-tree/',
  'Climbing Stairs': 'https://leetcode.com/problems/climbing-stairs/',
  'Number of Islands': 'https://leetcode.com/problems/number-of-islands/',
  'Longest Common Prefix': 'https://leetcode.com/problems/longest-common-prefix/',
  'Search in Rotated Sorted Array': 'https://leetcode.com/problems/search-in-rotated-sorted-array/',
  'LRU Cache': 'https://leetcode.com/problems/lru-cache/'
};

const namedProblems = {
  'Two Pointers': ['Two Sum II','Container With Most Water','Remove Duplicates','3Sum','Trapping Rain Concept'],
  'Sliding Window': ['Longest Substring Challenge','Minimum Window Concept','Maximum Sum Subarray','Longest Repeating Pattern','Sliding Median Practice'],
  'Binary Search': ['Lower Bound','Upper Bound','Search Insert Position','Minimum in Rotated Array','Find Peak Element'],
  'String Manipulation': ['Reverse Words','Character Frequency','Remove Duplicate Characters','Compress String','String Rotation'],
  'Hash Maps': ['Frequency Counter','First Unique Character','Group Anagrams','Subarray Sum','Longest Consecutive Sequence'],
  'Binary Trees': ['Level Order Traversal','Maximum Depth','Diameter of Tree','Symmetric Tree','Balanced Binary Tree'],
  'Binary Search Trees': ['Validate BST','Insert into BST','Delete from BST','Kth Smallest Element','Lowest Common Ancestor in BST'],
  'BFS': ['Graph Distance','Shortest Path in Grid','Rotting Oranges','Word Ladder State','Multi-source BFS'],
  'DFS': ['Connected Components','Cycle in Graph','Count Islands','Graph Bipartite Check','Path Existence'],
  'Knapsack': ['0/1 Knapsack','Unbounded Knapsack','Partition Equal Subset','Minimum Coin Change','Target Sum'],
  'Longest Common Subsequence': ['LCS Length','Print LCS','Shortest Common Supersequence','Edit Distance','Distinct Subsequences'],
  'Greedy Algorithms': ['Activity Selection','Minimum Platforms','Jump Game','Coin Change Greedy','Maximum Meetings'],
  'Backtracking': ['Generate Subsets','Permutations','Combination Sum','N-Queens','Sudoku Solver'],
  'Trie': ['Implement Trie','Word Search II','Longest Prefix','Prefix Counting','Search Suggestions'],
  'Heap': ['Kth Largest Element','Top K Frequent','Merge K Lists','Median Finder','Task Scheduler'],
  'Matrix': ['Matrix Spiral','Rotate Matrix','Search 2D Matrix','Set Matrix Zeroes','Word Search'],
  'Recursion': ['Factorial','Power Calculation','Tower of Hanoi','Fibonacci','Generate Binary Strings']
};

export const VERIFIED_PROBLEM_TITLES = Object.keys(LEETCODE_LINKS);

export const CODING_PROBLEMS = (() => {
  const titles = [
    'Two Sum','Valid Parentheses','Best Time to Buy and Sell Stock','Maximum Subarray','Merge Two Sorted Lists',
    'Linked List Cycle','Invert Binary Tree','Climbing Stairs','Number of Islands','Longest Common Prefix',
    'Search in Rotated Sorted Array','LRU Cache'
  ];
  const problems = [];
  let id = 1;

  const allSubtopics = Object.entries(DSA_TOPIC_LIBRARY).flatMap(([category, subtopics]) =>
    subtopics.map(subtopic => ({ category, subtopic }))
  );

  allSubtopics.forEach((topic, topicIndex) => {
    for (let variant = 1; variant <= 5; variant++) {
      let title;
      if (id <= titles.length) title = titles[id - 1];
      else {
        const variants = namedProblems[topic.subtopic];
        title = variants ? variants[(variant - 1) % variants.length] : `${topic.subtopic} Practice ${variant}`;
      }
      const difficulty = variant === 1 ? 'Easy' : variant === 2 ? 'Medium' : variant === 3 ? 'Easy' : variant === 4 ? 'Medium' : 'Hard';
      const acceptance = `${[48,54,41,66,37][topicIndex % 5] - ((variant - 1) % 4) + 12}%`;
      const companies = [['Google','Amazon','Microsoft'],['Meta','Amazon'],['Adobe','Infosys'],['Atlassian','Salesforce'],['Accenture','TCS']][topicIndex % 5];

      problems.push({
        id,
        title,
        category: topic.category,
        subtopic: topic.subtopic,
        topic: topic.subtopic,
        difficulty,
        acceptance,
        problem: `Solve ${title} using a clear, reproducible approach. Read the input, identify edge cases, apply ${topic.subtopic} concepts, and return the required output.`,
        input: `n = 5 · sample data for ${topic.subtopic}`,
        output: 'Expected result for the sample data',
        constraints: `Use the stated input limits. Optimize beyond a brute-force solution whenever possible for ${topic.subtopic}.`,
        hint: `First define the input, output, and state needed for ${topic.subtopic}. Test the smallest and largest valid cases before writing the final loop or recursion.`,
        bruteForce: `Evaluate every possible candidate or state that could produce the answer, while validating edge cases and avoiding invalid inputs.`,
        approach: `Apply ${topic.subtopic} patterns. Track the relevant state, discard impossible states, and update the answer in a single pass or controlled recurrence.`,
        explanation: `This problem demonstrates ${topic.subtopic}. The core step is to maintain the correct invariant, then combine or update each candidate until the final answer is proven.`,
        dryRun: `Start with the smallest sample, update state for each input item, verify the result, and then test a boundary case.`,
        time: difficulty === 'Easy' ? 'O(n)' : difficulty === 'Medium' ? 'O(n log n)' : 'O(n × m)',
        space: difficulty === 'Hard' ? 'O(n × m)' : 'O(n)',
        solution: `// ${title}\nfunction solve(input) {\n  // Implement the ${topic.subtopic} solution here.\n  // Validate input, maintain state, and return the computed result.\n  return input;\n}`,
        sampleTest: 'n = 5',
        hiddenTests: ['n = 1', 'n = 10', 'empty or minimum input'],
        companies,
        leetcode: LEETCODE_LINKS[title] || null,
        status: 'unsolved',
        bookmarked: false
      });
      id++;
    }
  });

  return problems;
})();

export const CODING_TOPICS = [
  ...Object.entries(DSA_TOPIC_LIBRARY).flatMap(([category, subtopics]) =>
    subtopics.map(subtopic => ({ category, subtopic }))
  )
];
