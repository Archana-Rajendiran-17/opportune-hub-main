import React, { useEffect, useMemo, useRef, useState } from 'react';
import Editor from '@monaco-editor/react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, PieChart, Pie, Cell } from 'recharts';
import {
  LayoutDashboard, Play, Code2, MessageSquareText, History, User,
  Clock3, Mic, MicOff, SkipForward, CheckCircle2, ArrowRight,
  RotateCcw, Trophy, TrendingUp, Target, AlertTriangle, ChevronRight,
  Sparkles, Send, BookOpen, Settings, Volume2, ArrowLeft
} from 'lucide-react';
import { CODING_PROBLEMS as CODING_PROBLEM_LIBRARY, DSA_TOPIC_LIBRARY } from '../data/codingProblems';

const DOMAINS = [
  'Full Stack Development', 'Java', 'Python', 'C', 'C++', 'C#', '.NET', 'React',
  'SQL', 'Data Science', 'AI/ML', 'Cloud Computing', 'Product Management'
];

const QUESTION_SETS = {
  technical: {
    'Full Stack Development': [
      'Explain the difference between server-side rendering and client-side rendering.',
      'How would you design authentication for a full-stack application?',
      'Describe REST API best practices and how you handle API failures.',
      'How would you improve performance in a React application?',
      'Explain database indexing and when you would use it.'
    ],
    Java: ['Explain JVM memory management.', 'What is the difference between ArrayList and LinkedList?', 'How does garbage collection work in Java?', 'Explain Spring dependency injection.', 'What are Java exceptions and checked exceptions?'],
    Python: ['Explain Python data types and mutability.', 'How does Python memory management work?', 'What are decorators and when should you use them?', 'Explain generators and iterators.', 'How would you optimize a slow Python function?'],
    SQL: ['Explain primary and foreign keys.', 'When should you use an index?', 'What is a window function?', 'Explain INNER JOIN and LEFT JOIN.', 'How would you optimize a slow SQL query?'],
    'AI/ML': ['Explain overfitting and underfitting.', 'Compare supervised and unsupervised learning.', 'How do you evaluate a classification model?', 'Explain gradient descent.', 'What is the purpose of train-validation-test splits?']
  },
  hr: [
    'Tell me about yourself and your career goals.',
    'Why should we hire you for this role?',
    'Describe a challenge you solved in a team.',
    'What is your greatest strength?',
    'Where do you see yourself in three years?'
  ],
  behavioral: [
    'Tell me about a time you faced a difficult deadline.',
    'Describe a situation where you resolved a team conflict.',
    'Give an example of leadership without authority.',
    'Tell me about a mistake you made and what you learned.',
    'Describe a time you showed initiative.'
  ],
  coding: [
    'Write a function that reverses a string.',
    'Find the maximum sum subarray using an efficient approach.',
    'Implement a two-sum solution.',
    'Detect whether a linked list has a cycle.',
    'Write a function to validate balanced parentheses.'
  ],
  mixed: [
    'Explain a project you built and the decisions you made.',
    'What is your approach to debugging a production issue?',
    'Tell me about a challenge you handled with a team.',
    'Explain the time complexity of a solution you recently implemented.',
    'Why do you want this role and what will you contribute?'
  ]
};

const codingTemplates = {
  JavaScript: `function solve(input) {\n  // Write your solution here\n  return input;\n}\n\nconsole.log(solve([1, 2, 3]));`,
  Python: `def solve(input):\n    # Write your solution here\n    return input\n\nprint(solve([1, 2, 3]))`,
  C: `#include <stdio.h>\n\nint main(void) {\n    // Write your solution here\n    printf("Hello, InterviewMate\\n");\n    return 0;\n}`,
  'C++': `#include <iostream>\nusing namespace std;\n\nint main() {\n    // Write your solution here\n    cout << "Hello, InterviewMate" << endl;\n    return 0;\n}`,
  Java: `public class Main {\n    public static void main(String[] args) {\n        // Write your solution here\n        System.out.println("Hello, InterviewMate");\n    }\n}`,
  'C#': `using System;\n\nclass Program {\n    static void Main() {\n        // Write your solution here\n        Console.WriteLine("Hello, InterviewMate");\n    }\n}`
};

const CODING_PROBLEMS = [
  {
    id: 1, title: 'Two Sum', difficulty: 'Easy', topic: 'Array', acceptance: '58%',
    problem: 'Given an array of integers nums and an integer target, return the indices of two numbers that add up to target.',
    input: 'nums = [2, 7, 11, 15], target = 9', output: '[0, 1]',
    constraints: '2 ≤ nums.length ≤ 10⁴ · only one valid answer exists',
    hint: 'Store a number and its index while scanning. Before inserting nums[i], check whether target - nums[i] was seen earlier.',
    approach: 'Use a hash map. For each value, calculate the required complement. If the complement exists, return both indices. Otherwise, store the current value and index.',
    explanation: 'One pass is sufficient because we can check the required complement immediately. No second pass is required.',
    time: 'O(n)', space: 'O(n)',
    solution: 'function twoSum(nums, target) {\n  const seen = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const complement = target - nums[i];\n    if (seen.has(complement)) return [seen.get(complement), i];\n    seen.set(nums[i], i);\n  }\n  return [];\n}',
    leetcode: 'https://leetcode.com/problems/two-sum/'
  },
  {
    id: 2, title: 'Valid Parentheses', difficulty: 'Easy', topic: 'Stack', acceptance: '42%',
    problem: 'Given a string containing brackets, determine whether every opening bracket has a matching closing bracket in the correct order.',
    input: 's = "({[]})"', output: 'true',
    constraints: 'String length ≤ 10⁴ · brackets are only (, ), {, }, [, ]',
    hint: 'Push opening brackets onto a stack. When a closing bracket appears, compare it with the stack top.',
    approach: 'Use a stack and a mapping from closing to opening brackets. Ignore unmatched opening or closing brackets carefully.',
    explanation: 'A stack works because the most recently opened bracket must be closed first. This is a Last-In-First-Out problem.',
    time: 'O(n)', space: 'O(n)',
    solution: 'function isValid(s) {\n  const stack = [];\n  const pairs = { ")": "(", "}": "{", "]": "[" };\n  for (const char of s) {\n    if ("({[".includes(char)) stack.push(char);\n    else if (stack.pop() !== pairs[char]) return false;\n  }\n  return stack.length === 0;\n}',
    leetcode: 'https://leetcode.com/problems/valid-parentheses/'
  },
  {
    id: 3, title: 'Best Time to Buy and Sell Stock', difficulty: 'Easy', topic: 'Array', acceptance: '54%',
    problem: 'Given stock prices by day, find the maximum profit obtainable by buying before selling.',
    input: 'prices = [7, 1, 5, 3, 6, 4]', output: '5',
    constraints: '1 ≤ prices.length ≤ 10⁵ · each transaction is at most one buy and one sell',
    hint: 'Track the minimum price seen so far and calculate profit at every new price.',
    approach: 'Scan left to right while updating minimum price and maximum profit.',
    explanation: 'The optimal sell date is known after seeing prices. Earlier minimum prices can be reused for future calculations.',
    time: 'O(n)', space: 'O(1)',
    solution: 'function maxProfit(prices) {\n  let minPrice = Infinity, profit = 0;\n  for (const price of prices) {\n    minPrice = Math.min(minPrice, price);\n    profit = Math.max(profit, price - minPrice);\n  }\n  return profit;\n}',
    leetcode: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock/'
  },
  {
    id: 4, title: 'Maximum Subarray', difficulty: 'Medium', topic: 'Dynamic Programming', acceptance: '52%',
    problem: 'Return the largest sum of a contiguous subarray.',
    input: 'nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]', output: '6',
    constraints: 'Subarray must contain at least one element.',
    hint: 'Use Kadane’s algorithm. Reset the running sum when it becomes negative.',
    approach: 'Track the best subarray ending at the current index and the maximum seen overall.',
    explanation: 'If a running sum becomes negative, it cannot improve a future subarray, so it is reset.',
    time: 'O(n)', space: 'O(1)',
    solution: 'function maxSubArray(nums) {\n  let current = nums[0], best = nums[0];\n  for (let i = 1; i < nums.length; i++) {\n    current = Math.max(nums[i], current + nums[i]);\n    best = Math.max(best, current);\n  }\n  return best;\n}',
    leetcode: 'https://leetcode.com/problems/maximum-subarray/'
  },
  {
    id: 5, title: 'Merge Two Sorted Lists', difficulty: 'Easy', topic: 'Linked List', acceptance: '66%',
    problem: 'Merge two sorted linked lists into one sorted linked list.',
    input: 'list1 = [1,2,4], list2 = [1,3,4]', output: '[1,1,2,3,4,4]',
    constraints: 'Both input lists are sorted in ascending order.',
    hint: 'Create a dummy head and repeatedly connect the smaller current node.',
    approach: 'Use two pointers and a dummy node. Compare heads, attach the smaller node, then advance that pointer.',
    explanation: 'The sorted property allows a linear merge without repeatedly searching or sorting.',
    time: 'O(n + m)', space: 'O(1)',
    solution: 'function mergeTwoLists(l1, l2) {\n  const dummy = { next: null };\n  let tail = dummy;\n  while (l1 && l2) {\n    if (l1.val <= l2.val) { tail.next = l1; l1 = l1.next; }\n    else { tail.next = l2; l2 = l2.next; }\n    tail = tail.next;\n  }\n  tail.next = l1 || l2;\n  return dummy.next;\n}',
    leetcode: 'https://leetcode.com/problems/merge-two-sorted-lists/'
  },
  {
    id: 6, title: 'Linked List Cycle', difficulty: 'Easy', topic: 'Linked List', acceptance: '49%',
    problem: 'Determine whether a linked list contains a cycle.',
    input: 'head = [3,2,0,-4], pos = 1', output: 'true',
    constraints: 'pos ≥ 0 indicates a cycle, and pos = -1 means no cycle.',
    hint: 'Use fast and slow pointers. The fast pointer moves two nodes at a time.',
    approach: 'Move a slow pointer one step and a fast pointer two steps. If they meet, a cycle exists.',
    explanation: 'In a cyclic list, a faster runner must eventually enter the slow runner’s loop and meet it.',
    time: 'O(n)', space: 'O(1)',
    solution: 'function hasCycle(head) {\n  let slow = head, fast = head;\n  while (fast && fast.next) {\n    slow = slow.next;\n    fast = fast.next.next;\n    if (slow === fast) return true;\n  }\n  return false;\n}',
    leetcode: 'https://leetcode.com/problems/linked-list-cycle/'
  },
  {
    id: 7, title: 'Invert Binary Tree', difficulty: 'Easy', topic: 'Binary Tree', acceptance: '79%',
    problem: 'Mirror a binary tree by swapping every left and right child.',
    input: 'root = [4,2,7,1,3,6,9]', output: '[4,7,2,9,6,3,1]',
    constraints: 'The tree may contain at least 0 nodes.',
    hint: 'Invert children recursively, or swap children using a queue.',
    approach: 'At every node, recursively invert the left and right subtrees, then swap them.',
    explanation: 'Each node must mirror only its own two subtrees. Recursion naturally handles every node.',
    time: 'O(n)', space: 'O(h)',
    solution: 'function invertTree(root) {\n  if (!root) return null;\n  [root.left, root.right] = [invertTree(root.right), invertTree(root.left)];\n  return root;\n}',
    leetcode: 'https://leetcode.com/problems/invert-binary-tree/'
  },
  {
    id: 8, title: 'Climbing Stairs', difficulty: 'Easy', topic: 'Dynamic Programming', acceptance: '55%',
    problem: 'How many distinct ways can you climb n stairs if you may take 1 or 2 steps?',
    input: 'n = 5', output: '8',
    constraints: '1 ≤ n ≤ 45',
    hint: 'Ways(n) = ways(n - 1) + ways(n - 2).',
    approach: 'Use a Fibonacci-style dynamic programming recurrence and only keep the last two states.',
    explanation: 'To reach step n, you can come from n-1 or n-2, so their answer counts are combined.',
    time: 'O(n)', space: 'O(1)',
    solution: 'function climbStairs(n) {\n  let first = 1, second = 1;\n  for (let i = 2; i <= n; i++) {\n    [first, second] = [second, first + second];\n  }\n  return n === 0 ? 1 : second;\n}',
    leetcode: 'https://leetcode.com/problems/climbing-stairs/'
  },
  {
    id: 9, title: 'Number of Islands', difficulty: 'Medium', topic: 'Graph', acceptance: '58%',
    problem: 'Count islands in a 2D grid where 1 represents land and 0 represents water.',
    input: 'grid = [["1","1","0"],["1","0","0"],["0","0","1"]]', output: '2',
    constraints: 'Inspect only horizontal and vertical neighbors.',
    hint: 'Use DFS or BFS. Mark every visited land cell to prevent recounting.',
    approach: 'Traverse the grid. When land is found, increment islands and use DFS to mark the full component.',
    explanation: 'Each connected land component represents one island. The traversal visits each component exactly once.',
    time: 'O(rows × columns)', space: 'O(rows × columns)',
    solution: 'function numIslands(grid) {\n  let count = 0;\n  const visit = (r, c) => {\n    if (r < 0 || c < 0 || r >= grid.length || c >= grid[0].length || grid[r][c] === "0") return;\n    grid[r][c] = "0";\n    visit(r+1,c); visit(r-1,c); visit(r,c+1); visit(r,c-1);\n  };\n  for (let r = 0; r < grid.length; r++) for (let c = 0; c < grid[0].length; c++) {\n    if (grid[r][c] === "1") { count++; visit(r,c); }\n  }\n  return count;\n}',
    leetcode: 'https://leetcode.com/problems/number-of-islands/'
  },
  {
    id: 10, title: 'Longest Common Prefix', difficulty: 'Easy', topic: 'String', acceptance: '44%',
    problem: 'Write a function to find the longest common prefix among an array of strings.',
    input: 'strs = ["flower","flow","flight"]', output: '"fl"',
    constraints: 'If no prefix is common, return an empty string.',
    hint: 'Compare characters vertically across the first string and all remaining strings.',
    approach: 'Start with the first string, then reduce it until every string begins with the prefix.',
    explanation: 'The prefix can never be longer than the shortest or first string, so progressive reduction is efficient.',
    time: 'O(S)', space: 'O(1)',
    solution: 'function longestCommonPrefix(strs) {\n  if (!strs.length) return "";\n  let prefix = strs[0];\n  for (const word of strs) {\n    while (!word.startsWith(prefix)) prefix = prefix.slice(0, -1);\n  }\n  return prefix;\n}',
    leetcode: 'https://leetcode.com/problems/longest-common-prefix/'
  },
  {
    id: 11, title: 'Search in Rotated Sorted Array', difficulty: 'Medium', topic: 'Binary Search', acceptance: '43%',
    problem: 'Search for a target value in a rotated sorted array in O(log n) time.',
    input: 'nums = [4,5,6,7,0,1,2], target = 0', output: '4',
    constraints: 'The array contains unique values and is rotated at an unknown index.',
    hint: 'At least one half of a rotated sorted array is guaranteed to be sorted.',
    approach: 'Determine which half is sorted, then check whether the target is inside that sorted range.',
    explanation: 'Once the sorted half is identified, binary search can discard the other half safely.',
    time: 'O(log n)', space: 'O(1)',
    solution: 'function search(nums, target) {\n  let left = 0, right = nums.length - 1;\n  while (left <= right) {\n    const mid = Math.floor((left + right) / 2);\n    if (nums[mid] === target) return mid;\n    if (nums[left] <= nums[mid]) {\n      if (nums[left] <= target && target < nums[mid]) right = mid - 1;\n      else left = mid + 1;\n    } else {\n      if (nums[mid] < target && target <= nums[right]) left = mid + 1;\n      else right = mid - 1;\n    }\n  }\n  return -1;\n}',
    leetcode: 'https://leetcode.com/problems/search-in-rotated-sorted-array/'
  },
  {
    id: 12, title: 'LRU Cache', difficulty: 'Medium', topic: 'Design', acceptance: '42%',
    problem: 'Design an LRU cache supporting get and put operations in O(1) average time.',
    input: 'put(1,1), put(2,2), get(1), put(3,3), get(2)', output: '-1 for get(2)',
    constraints: 'Respect the cache capacity and evict the least recently used item.',
    hint: 'Combine a hash map for lookup with a doubly linked list for recency ordering.',
    approach: 'Map keys to list nodes. Move accessed or updated keys to the front and remove the tail when capacity is exceeded.',
    explanation: 'The map provides O(1) lookup, while the linked list provides O(1) insertion and eviction.',
    time: 'O(1) average per operation', space: 'O(capacity)',
    solution: 'class LRUCache {\n  constructor(capacity) { this.capacity = capacity; this.map = new Map(); }\n  get(key) {\n    if (!this.map.has(key)) return -1;\n    const value = this.map.get(key); this.map.delete(key); this.map.set(key, value);\n    return value;\n  }\n  put(key, value) {\n    if (this.map.has(key)) this.map.delete(key);\n    this.map.set(key, value);\n    if (this.map.size > this.capacity) this.map.delete(this.map.keys().next().value);\n  }\n}',
    leetcode: 'https://leetcode.com/problems/lru-cache/'
  }
];

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function InterviewMateAI({ user, onBack }) {
  const [activeView, setActiveView] = useState('dashboard');
  const [interview, setInterview] = useState(null);
  const [setup, setSetup] = useState({
    type: 'Technical', domain: 'Full Stack Development', level: 'Fresher',
    difficulty: 'Medium', questionCount: 5, duration: 30
  });
  const [answer, setAnswer] = useState('');
  const [elapsed, setElapsed] = useState(0);
  const [isListening, setIsListening] = useState(false);
  const [history, setHistory] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('interviewmate_history') || '[]');
      return Array.isArray(saved) ? saved.filter(item => item && typeof item === 'object' && item.id) : [];
    }
    catch { return []; }
  });
  const [assistantMessages, setAssistantMessages] = useState([
    { sender: 'ai', text: 'Hello! I can help you understand interview questions, prepare a roadmap, or explain any technical concept.' }
  ]);
  const [assistantInput, setAssistantInput] = useState('');
  const [codeLanguage, setCodeLanguage] = useState('JavaScript');
  const [code, setCode] = useState(codingTemplates.JavaScript);
  const [codeOutput, setCodeOutput] = useState('');
  const [hintVisible, setHintVisible] = useState(false);
  const [selectedProblemId, setSelectedProblemId] = useState(1);
  const [codingSearch, setCodingSearch] = useState('');
  const [codingDifficulty, setCodingDifficulty] = useState('All');
  const [codingTopic, setCodingTopic] = useState('All');
  const [codingCompany, setCodingCompany] = useState('All');
  const [codingTab, setCodingTab] = useState('description');
  const [codingSort, setCodingSort] = useState('Number');
  const recognitionRef = useRef(null);

  const codingProgressKey = `coding_progress_${user?.email || 'guest'}`;
  const [codingProgress, setCodingProgress] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(codingProgressKey) || 'null');
      return {
        solved: Array.isArray(saved?.solved) ? saved.solved : [],
        attempted: Array.isArray(saved?.attempted) ? saved.attempted : [],
        bookmarks: Array.isArray(saved?.bookmarks) ? saved.bookmarks : [],
        submissions: Array.isArray(saved?.submissions) ? saved.submissions : [],
        streak: Number.isFinite(saved?.streak) ? saved.streak : 0,
        completedDates: Array.isArray(saved?.completedDates) ? saved.completedDates : []
      };
    }
    catch { return { solved: [], attempted: [], bookmarks: [], submissions: [], streak: 0, completedDates: [] }; }
  });
  const [codingStatusTab, setCodingStatusTab] = useState('All Problems');
  const [isExecuting, setIsExecuting] = useState(false);
  const [customInput, setCustomInput] = useState('');
  const [submissionStatus, setSubmissionStatus] = useState('');

  useEffect(() => {
    if (!interview || interview.finished) return undefined;
    const timer = setInterval(() => {
      setElapsed(value => {
        if (value + 1 >= interview.duration * 60) {
          clearInterval(timer);
          finishInterview(true);
          return interview.duration * 60;
        }
        return value + 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [interview]);

  const questions = useMemo(() => {
    if (!interview) return [];
    const typeKey = interview.type.toLowerCase();
    let source = typeKey === 'technical'
      ? (QUESTION_SETS.technical[interview.domain] || QUESTION_SETS.technical['Full Stack Development'])
      : (QUESTION_SETS[typeKey] || QUESTION_SETS.mixed);

    const difficultyPrefix = {
      Easy: 'For an easy level, explain clearly: ',
      Medium: 'With a practical example, explain: ',
      Hard: 'Cover edge cases, trade-offs, and implementation details: '
    }[interview.difficulty];

    return source.slice(0, interview.questionCount).map((question, index) =>
      typeKey === 'coding' ? question : `${difficultyPrefix}${question}`
    );
  }, [interview]);

  const startInterview = () => {
    setInterview({
      ...setup,
      type: setup.type,
      duration: Number(setup.duration),
      questionCount: Number(setup.questionCount),
      current: 0,
      responses: [],
      finished: false,
      startedAt: new Date().toISOString()
    });
    setElapsed(0);
    setAnswer('');
    setActiveView('interview');
  };

  const evaluateAnswer = (text) => {
    const clean = text.trim();
    const words = clean ? clean.split(/\s+/).length : 0;
    const indicators = /because|how|example|result|impact|approach|trade-off|complexity|time|space|team|learned|situation|task|action|database|api|query|test/i;
    let technical = 3;
    if (words >= 25) technical += 2;
    if (words >= 60) technical += 1;
    if (indicators.test(clean)) technical += 2;
    if (/\b(first|second|then|finally|step|edge case|complexity)\b/i.test(clean)) technical += 1;

    const relevance = Math.min(10, 4 + (words >= 20 ? 2 : 0) + (words >= 50 ? 2 : 0) + (indicators.test(clean) ? 2 : 0));
    const communication = Math.min(10, 3 + (words >= 20 ? 2 : 0) + (words >= 40 ? 2 : 0) + (/\b(clear|example|specifically|because)\b/i.test(clean) ? 2 : 0) + 1);
    const completeness = Math.min(10, 2 + (words >= 15 ? 2 : 0) + (words >= 35 ? 2 : 0) + (words >= 70 ? 2 : 0) + (indicators.test(clean) ? 2 : 0));

    const score = Math.max(1, Math.min(10, Math.round((technical + relevance + communication + completeness) / 4)));
    const feedback = [];
    if (words < 35) feedback.push('Give a more detailed answer with a clear example.');
    if (!indicators.test(clean)) feedback.push('Include your approach, reasoning, or a concrete outcome.');
    if (words >= 35) feedback.push('Your answer has enough depth to demonstrate understanding.');
    if (score >= 8) feedback.push('Structure the answer clearly and continue with concise examples.');

    return { score, technical: Math.min(10, technical), relevance, communication, completeness, feedback };
  };

  const submitAnswer = (skipped = false) => {
    if (!interview || interview.finished) return;
    const evaluation = skipped
      ? { score: 2, technical: 2, relevance: 2, communication: 2, completeness: 2, feedback: ['This question was skipped. Review the topic and practice a structured answer.'] }
      : evaluateAnswer(answer);

    const updated = {
      ...interview,
      responses: [...interview.responses, {
        question: questions[interview.current],
        answer: skipped ? 'Skipped' : answer,
        evaluation,
        skipped
      }]
    };

    if (interview.current + 1 >= questions.length) {
      finishInterview(false, updated.responses);
    } else {
      setInterview({ ...updated, current: interview.current + 1 });
      setAnswer('');
    }
  };

  const finishInterview = (timedOut = false, existingResponses = null) => {
    if (!interview) return;
    const responses = existingResponses || interview.responses;
    if (!responses.length) return;
    const average = Math.round((responses.reduce((sum, item) => sum + item.evaluation.score, 0) / responses.length) * 10);
    const technical = Math.round(responses.reduce((sum, item) => sum + item.evaluation.technical, 0) / responses.length * 10);
    const communication = Math.round(responses.reduce((sum, item) => sum + item.evaluation.communication, 0) / responses.length * 10);
    const strengths = responses.filter(item => item.evaluation.score >= 7).length;
    const weak = responses.filter(item => item.evaluation.score < 6).length;

    const report = {
      id: `interview-${Date.now()}`,
      date: new Date().toISOString(),
      type: interview.type,
      domain: interview.domain,
      difficulty: interview.difficulty,
      duration: formatTime(elapsed),
      timedOut,
      overall: average,
      technical,
      communication,
      strengths: strengths >= 2 ? 'Strong examples and clear technical reasoning' : 'Good willingness to explain concepts',
      weaknesses: weak >= 2 ? 'Answer detail, structure, and completeness' : 'Consistency across longer answers',
      recommendations: weak >= 2
        ? ['Practice STAR answers', 'Explain trade-offs and edge cases', 'Add a result or impact to every example']
        : ['Practice 60-second summaries', 'Review advanced domain concepts', 'Complete one timed mock weekly'],
      responses
    };

    const nextHistory = [report, ...history].slice(0, 20);
    setHistory(nextHistory);
    localStorage.setItem('interviewmate_history', JSON.stringify(nextHistory));
    setInterview({ ...interview, finished: true, report });
    setActiveView('report');
  };

  const toggleListening = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setAnswer(prev => `${prev}${prev ? ' ' : ''}[Speech recognition is not supported by this browser.]`);
      return;
    }
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'en-US';
    recognition.onresult = (event) => {
      let transcript = '';
      for (let i = event.resultIndex; i < event.results.length; i++) transcript += event.results[i][0].transcript;
      setAnswer(prev => `${prev}${prev && !prev.endsWith(' ') ? ' ' : ''}${transcript}`);
    };
    recognition.onend = () => setIsListening(false);
    recognition.onerror = () => setIsListening(false);
    recognition.start();
    recognitionRef.current = recognition;
    setIsListening(true);
  };

  const runCode = async (isSubmission = false) => {
    setIsExecuting(true);
    setSubmissionStatus(isSubmission ? 'Submitting...' : 'Running...');
    const runtimes = {
      JavaScript: ['javascript', '18.15.0'], Python: ['python', '3.10.0'], C: ['c', '10.2.0'],
      'C++': ['c++', '10.2.0'], Java: ['java', '15.0.2'], 'C#': ['csharp', '6.12.0']
    };
    try {
      const [language, version] = runtimes[codeLanguage];
      const response = await fetch('https://emkc.org/api/v2/piston/execute', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          language, version,
          files: [{ name: codeLanguage === 'Java' ? 'Main.java' : codeLanguage === 'C#' ? 'Main.cs' : 'main', content: code }],
          stdin: customInput, run_timeout: 10000
        })
      });
      if (!response.ok) throw new Error(`Execution service returned ${response.status}`);
      const result = await response.json();
      const stdout = result.run?.stdout?.trim() || '';
      const stderr = result.run?.stderr?.trim() || '';
      const compileError = result.compile?.stderr?.trim() || '';
      if (compileError) { setCodeOutput(`Compilation Error\n${compileError}`); setSubmissionStatus('Compilation Error'); }
      else if (stderr) { setCodeOutput(`Runtime Error\n${stderr}`); setSubmissionStatus('Runtime Error'); }
      else {
        setCodeOutput(stdout || 'Program completed successfully with no console output.');
        setSubmissionStatus(isSubmission ? 'Accepted - executed successfully' : 'Execution successful');
        if (isSubmission) {
          const problemId = selectedCodingProblem.id;
          setCodingProgress(prev => {
            const solved = prev.solved.includes(problemId) ? prev.solved : [...prev.solved, problemId];
            const attempted = prev.attempted.includes(problemId) ? prev.attempted : [...prev.attempted, problemId];
            const today = new Date().toISOString().slice(0, 10);
            const completedDates = prev.completedDates.includes(today) ? prev.completedDates : [...prev.completedDates, today];
            return { ...prev, solved, attempted, completedDates,
              streak: prev.completedDates.includes(today) ? prev.streak : prev.streak + 1,
              submissions: [{ problemId, title: selectedCodingProblem.title, status: 'Accepted', date: new Date().toISOString(), language: codeLanguage }, ...prev.submissions].slice(0, 50)
            };
          });
        }
      }
    } catch (error) {
      setCodeOutput(`Execution unavailable: ${error.message}`);
      setSubmissionStatus('Execution unavailable');
    } finally { setIsExecuting(false); }
  };

  const sendAssistant = () => {
    const prompt = assistantInput.trim();
    if (!prompt) return;
    const lower = prompt.toLowerCase();
    const codingContext = activeView === 'coding' ? ` For the selected problem “${selectedCodingProblem.title}”, focus on ${selectedCodingProblem.topic}.` : '';
    let reply = `Start by identifying the core concept, explain where it is used, give one example, and then mention its trade-offs or complexity.${codingContext}`;
    if (/hr|tell me|self|salary|strength|weakness/.test(lower)) reply = 'Use a 60-second structure: Present role and background, two relevant strengths with examples, and your next career goal. Keep salary negotiation separate and market-focused.';
    if (/dsa|algorithm|array|graph|tree|dynamic|leetcode/.test(lower)) reply = 'Create a 6-week plan: Week 1 arrays and strings, Weeks 2–3 linked lists and trees, Week 4 graphs, Week 5 dynamic programming, and Week 6 timed mock rounds.';
    if (/react|javascript|frontend/.test(lower)) reply = 'Review JavaScript closures, async behavior, React state, rendering, hooks, and performance. Build one explanation project and be ready to discuss trade-offs.';
    if (/sql|database/.test(lower)) reply = 'Practice joins, indexes, transactions, normalization, window functions, and query optimization. For every SQL answer, explain data shape and edge cases.';

    setAssistantMessages(prev => [...prev, { sender: 'user', text: prompt }, { sender: 'ai', text: reply }]);
    setAssistantInput('');
  };

  const navItems = [
    ['dashboard', LayoutDashboard, 'Dashboard'], ['setup', Play, 'Start Interview'], ['coding', Code2, 'Coding Practice'],
    ['assistant', MessageSquareText, 'AI Assistant'], ['history', History, 'Interview History'], ['profile', User, 'Profile']
  ];

  const average = history.length ? Math.round(history.reduce((sum, item) => sum + item.overall, 0) / history.length) : 0;

  const selectedCodingProblem = CODING_PROBLEM_LIBRARY.find(problem => problem?.id === selectedProblemId)
    || CODING_PROBLEM_LIBRARY[0]
    || {
      id: 0,
      title: 'Coding Practice',
      difficulty: 'Easy',
      topic: 'General',
      companies: [],
      acceptance: '—',
      problem: 'Coding problem library is unavailable.',
      input: '',
      output: '',
      constraints: '',
      hint: '',
      approach: 'Review the fundamentals and try again.',
      explanation: 'No coding problem data is currently available.',
      time: 'N/A',
      space: 'N/A',
      solution: '// No solution available',
      leetcode: null
    };
  const filteredCodingProblems = CODING_PROBLEM_LIBRARY.filter(problem => {
    const matchesSearch = !codingSearch.trim() || `${problem.title} ${problem.topic} ${problem.category}`.toLowerCase().includes(codingSearch.toLowerCase().trim());
    const matchesDifficulty = codingDifficulty === 'All' || problem.difficulty === codingDifficulty;
    const matchesTopic = codingTopic === 'All' || problem.topic === codingTopic;
    const matchesCompany = codingCompany === 'All' || problem.companies.includes(codingCompany);
    const matchesStatus = codingStatusTab === 'All Problems' ||
      (codingStatusTab === 'Easy' && problem.difficulty === 'Easy') ||
      (codingStatusTab === 'Medium' && problem.difficulty === 'Medium') ||
      (codingStatusTab === 'Hard' && problem.difficulty === 'Hard') ||
      (codingStatusTab === 'Solved' && codingProgress.solved.includes(problem.id)) ||
      (codingStatusTab === 'Unsolved' && !codingProgress.solved.includes(problem.id)) ||
      (codingStatusTab === 'Bookmarked' && codingProgress.bookmarks.includes(problem.id));
    return matchesSearch && matchesDifficulty && matchesTopic && matchesCompany && matchesStatus;
  }).sort((a,b) => codingSort === 'Difficulty' ? ({Easy:1,Medium:2,Hard:3}[a.difficulty]-{Easy:1,Medium:2,Hard:3}[b.difficulty]) : a.id-b.id);

  useEffect(() => {
    localStorage.setItem(codingProgressKey, JSON.stringify(codingProgress));
  }, [codingProgress, codingProgressKey]);

  const toggleCodingBookmark = () => {
    const problemId = selectedCodingProblem.id;
    setCodingProgress(prev => ({ ...prev,
      attempted: prev.attempted.includes(problemId) ? prev.attempted : [...prev.attempted, problemId],
      bookmarks: prev.bookmarks.includes(problemId) ? prev.bookmarks.filter(id => id !== problemId) : [...prev.bookmarks, problemId]
    }));
  };

  return (
    <div className="interview-mate-layout" style={{ display: 'grid', gridTemplateColumns: '220px minmax(0, 1fr)', gap: '1rem', minHeight: '680px' }}>
      <aside className="card" style={{ height: 'fit-content', position: 'sticky', top: '88px', padding: '0.75rem' }}>
        {onBack && (
          <button onClick={onBack} className="btn-auth" style={{ width: '100%', justifyContent: 'center', marginBottom: '0.55rem', fontSize: '0.78rem' }}>
            <ArrowLeft size={16} /> Back to Preparation
          </button>
        )}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', padding: '0.55rem', marginBottom: '0.5rem' }}>
          <div style={{ width: '38px', height: '38px', borderRadius: '10px', background: 'linear-gradient(135deg,#7c3aed,#2563eb)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Sparkles size={20} /></div>
          <div><strong style={{ display: 'block', fontSize: '0.92rem' }}>InterviewMate</strong><span style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>AI Interview Platform</span></div>
        </div>
        {navItems.map(([id, Icon, label]) => (
          <button key={id} onClick={() => setActiveView(id)} style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '0.6rem', border: 'none', borderRadius: '9px', padding: '0.72rem 0.75rem', marginBottom: '0.25rem', cursor: 'pointer', background: activeView === id || (activeView === 'interview' && id === 'setup') || (activeView === 'report' && id === 'history') ? 'var(--brand-light)' : 'transparent', color: activeView === id ? 'var(--brand-primary)' : 'var(--text-secondary)', fontWeight: 700, fontSize: '0.82rem', textAlign: 'left' }}>
            <Icon size={17} /><span>{label}</span>
          </button>
        ))}
      </aside>

      <main style={{ minWidth: 0 }}>
        {activeView === 'dashboard' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.75rem' }}>
              <div><span style={{ color: 'var(--brand-primary)', fontSize: '0.78rem', fontWeight: 800 }}>INTERVIEW WORKSPACE</span><h1 style={{ fontSize: '1.65rem', marginTop: '0.15rem' }}>Welcome{user?.name ? `, ${user.name}` : ''}</h1></div>
              <button className="btn-post-job" onClick={() => setActiveView('setup')}><Play size={16} /> Start Interview</button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(190px,1fr))', gap: '0.75rem', marginBottom: '1rem' }}>
              {[['Interviews', history.length, Trophy], ['Average score', `${average || 0}%`, TrendingUp], ['Technical', history[0]?.technical ? `${history[0].technical}%` : '—', Target], ['HR performance', history[0]?.communication ? `${history[0].communication}%` : '—', MessageSquareText]].map(([label, value, Icon]) => (
                <div className="card" key={label}><div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ color: 'var(--text-muted)', fontSize: '0.78rem', fontWeight: 700 }}>{label}</span><Icon size={17} color="var(--brand-primary)" /></div><strong style={{ display: 'block', fontSize: '1.55rem', marginTop: '0.35rem' }}>{value}</strong></div>
              ))}
            </div>

            <div className="card" style={{marginBottom:'0.75rem'}}>
              <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:'0.75rem',flexWrap:'wrap',gap:'0.5rem'}}><h3>Coding Progress</h3><button className="btn-auth" onClick={()=>setActiveView('coding')}><Code2 size={15}/> Practice Coding</button></div>
              <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(150px,1fr))',gap:'0.55rem'}}>
                {[['Problems solved',codingProgress.solved.length],['Attempted',codingProgress.attempted.length],['Remaining',CODING_PROBLEM_LIBRARY.length-codingProgress.solved.length],['Current streak',`${codingProgress.streak} days`],['Bookmarked',codingProgress.bookmarks.length]].map(([label,value])=><div key={label} style={{background:'var(--bg-tertiary)',borderRadius:'9px',padding:'0.65rem'}}><span style={{fontSize:'0.68rem',color:'var(--text-muted)',fontWeight:700}}>{label}</span><strong style={{display:'block',fontSize:'1.15rem',marginTop:'0.25rem'}}>{value}</strong></div>)}
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(280px,1.4fr) minmax(260px,.8fr)', gap: '0.75rem' }}>
              <div className="card">
                <h3 style={{ marginBottom: '0.8rem' }}>Recent Interview History</h3>
                {history.length ? history.slice(0, 5).map(item => (
                  <button key={item.id} onClick={() => { setInterview({ finished: true, report: item }); setActiveView('report'); }} style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: 0, borderTop: '1px solid var(--border-light)', background: 'transparent', padding: '0.75rem 0', cursor: 'pointer', color: 'var(--text-primary)' }}><div style={{ textAlign: 'left' }}><strong style={{ fontSize: '0.85rem' }}>{item.type} • {item.domain}</strong><div style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>{new Date(item.date).toLocaleDateString()}</div></div><div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--brand-primary)', fontWeight: 800 }}>{item.overall}% <ChevronRight size={16} /></div></button>
                )) : <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Complete an interview to start tracking progress.</p>}
              </div>
              <div className="card">
                <h3 style={{ marginBottom: '0.8rem' }}>Recommended Practice</h3>
                {['System design fundamentals', 'STAR interview answers', 'Time complexity analysis'].map(topic => <div key={topic} style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', padding: '0.55rem 0', borderTop: '1px solid var(--border-light)', fontSize: '0.82rem' }}><BookOpen size={15} color="#8b5cf6" />{topic}</div>)}
              </div>
            </div>

            <div className="card" style={{marginBottom:'0.55rem',padding:'0.75rem',display:'flex',justifyContent:'space-between',alignItems:'center',gap:'0.75rem',flexWrap:'wrap',background:'linear-gradient(135deg,var(--brand-light),var(--bg-secondary))'}}>
              {(() => { const dailyIndex = CODING_PROBLEM_LIBRARY.length ? Math.abs(new Date().setHours(0,0,0,0) / 86400000) % CODING_PROBLEM_LIBRARY.length : 0; const daily = CODING_PROBLEM_LIBRARY[dailyIndex] || CODING_PROBLEM_LIBRARY[0] || {id:0,title:'Coding Practice',topic:'General',difficulty:'Easy'}; return <><div><span style={{fontSize:'0.68rem',fontWeight:800,color:'var(--brand-primary)'}}>DAILY CHALLENGE • {new Date().toLocaleDateString()}</span><h3 style={{fontSize:'0.95rem',marginTop:'0.2rem'}}>{daily.id}. {daily.title}</h3><span style={{fontSize:'0.72rem',color:'var(--text-muted)'}}>{daily.topic} • {daily.difficulty}</span></div><button className="btn-post-job" onClick={()=>{setSelectedProblemId(daily.id);setCodingTab('description');}}>Solve Challenge <ArrowRight size={15}/></button></>; })()}
            </div>

            <div style={{display:'flex',gap:'0.35rem',overflowX:'auto',marginBottom:'0.55rem'}}>
              {['All Problems','Easy','Medium','Hard','Solved','Unsolved','Bookmarked'].map(tab=><button key={tab} onClick={()=>setCodingStatusTab(tab)} className="btn-auth" style={{whiteSpace:'nowrap',padding:'0.45rem 0.7rem',background:codingStatusTab===tab?'var(--brand-primary)':'var(--bg-secondary)',color:codingStatusTab===tab?'white':'var(--text-secondary)',borderColor:codingStatusTab===tab?'var(--brand-primary)':'var(--border-light)'}}>{tab}</button>)}
            </div>
            <div className="card" style={{padding:'0.75rem',marginBottom:'0.75rem',display:'grid',gridTemplateColumns:'minmax(180px,1.5fr) minmax(130px,.7fr) minmax(130px,.7fr) minmax(130px,.7fr) minmax(110px,.5fr)',gap:'0.6rem'}}>
              <input className="input-field"
                style={{paddingLeft:'1rem'}}
                placeholder="Search problems or topics..."
                value={codingSearch}
                onChange={e=>setCodingSearch(e.target.value)}
              />
              <select className="select-field" value={codingDifficulty} onChange={e=>setCodingDifficulty(e.target.value)}>
                <option>All</option>
                <option>Easy</option>
                <option>Medium</option>
                <option>Hard</option>
              </select>
              <select className="select-field" value={codingTopic} onChange={e=>setCodingTopic(e.target.value)}><option>All</option>{[...new Set(CODING_PROBLEM_LIBRARY.map(problem=>problem.topic))].map(topic=><option key={topic}>{topic}</option>)}</select>
              <select className="select-field" value={codingCompany} onChange={e=>setCodingCompany(e.target.value)}><option>All</option>{[...new Set(CODING_PROBLEM_LIBRARY.flatMap(problem=>problem.companies))].sort().map(company=><option key={company}>{company}</option>)}</select>
              <select className="select-field" value={codingSort} onChange={e=>setCodingSort(e.target.value)}><option>Number</option><option>Difficulty</option></select>
            </div>

            <div style={{display:'grid',gridTemplateColumns:'minmax(220px,.55fr) minmax(380px,1.45fr)',gap:'0.75rem'}}>
              <div className="card" style={{padding:'0.55rem',maxHeight:'690px',overflowY:'auto'}}>
                <div style={{display:'flex',justifyContent:'space-between',padding:'0.35rem 0.45rem 0.6rem'}}><strong style={{fontSize:'0.82rem'}}>Problems</strong><span style={{fontSize:'0.72rem',color:'var(--text-muted)'}}>{filteredCodingProblems.length} listed</span></div>
                {filteredCodingProblems.map(problem=>{
                  const selected=problem.id===selectedProblemId;
                  const difficultyColor=problem.difficulty==='Easy'?'#10b981':problem.difficulty==='Medium'?'#f59e0b':'#ef4444';
                  return (
                    <button
                      key={problem.id}
                      onClick={() => { setSelectedProblemId(problem.id); setCodingTab('description'); setHintVisible(false); setCodeOutput(''); }}
                      style={{ width: '100%', textAlign: 'left', border: selected ? '1px solid var(--brand-primary)' : '1px solid var(--border-light)', borderRadius: '9px', background: selected ? 'var(--brand-light)' : 'var(--bg-secondary)', padding: '0.65rem', marginBottom: '0.45rem', cursor: 'pointer', color: 'var(--text-primary)' }}
                    >
                      <div style={{display:'flex',justifyContent:'space-between',gap:'0.5rem'}}><strong style={{fontSize:'0.82rem'}}>{problem.id}. {problem.title}</strong><span style={{fontSize:'0.68rem',color:difficultyColor,fontWeight:800}}>{problem.difficulty}</span></div>
                      <div style={{display:'flex',justifyContent:'space-between',marginTop:'0.35rem',fontSize:'0.69rem',color:'var(--text-muted)'}}><span>{problem.topic}</span><span>{problem.acceptance} accepted</span></div>
                    </button>
                  );
                })}
                {!filteredCodingProblems.length&&<p style={{padding:'1rem',fontSize:'0.82rem',color:'var(--text-muted)',textAlign:'center'}}>No problems match your filters.</p>}
              </div>

              <div className="card" style={{padding:'0',overflow:'hidden'}}>
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'0.75rem 0.85rem',borderBottom:'1px solid var(--border-light)',flexWrap:'wrap',gap:'0.5rem'}}><div><h2 style={{fontSize:'1.05rem'}}>{selectedCodingProblem.id}. {selectedCodingProblem.title}</h2><span style={{fontSize:'0.72rem',color:selectedCodingProblem.difficulty==='Easy'?'#10b981':selectedCodingProblem.difficulty==='Medium'?'#f59e0b':'#ef4444',fontWeight:800}}>{selectedCodingProblem.difficulty}</span><span style={{fontSize:'0.72rem',color:'var(--text-muted)',marginLeft:'0.6rem'}}>{selectedCodingProblem.topic}</span></div>
                  <select className="select-field" value={codeLanguage} onChange={e=>{setCodeLanguage(e.target.value);setCode(codingTemplates[e.target.value]);setCodeOutput('');}}>{Object.keys(codingTemplates).map(language=><option key={language}>{language}</option>)}</select>
                </div>

                <div style={{display:'flex',gap:'0.25rem',padding:'0.5rem 0.75rem',borderBottom:'1px solid var(--border-light)',overflowX:'auto'}}>{[['description','Description'],['solution','Solution'],['explanation','Explanation']].map(([id,label])=><button key={id} onClick={()=>setCodingTab(id)} style={{border:'none',borderRadius:'7px',padding:'0.42rem 0.65rem',cursor:'pointer',background:codingTab===id?'var(--brand-primary)':'transparent',color:codingTab===id?'white':'var(--text-secondary)',fontSize:'0.78rem',fontWeight:700}}>{label}</button>)}</div>

                {codingTab==='description'&&<div style={{padding:'0.85rem'}}>
                  <p style={{fontSize:'0.86rem',color:'var(--text-secondary)',lineHeight:1.65}}>{selectedCodingProblem.problem}</p>
                  <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(180px,1fr))',gap:'0.55rem',margin:'0.75rem 0'}}><div style={{background:'var(--bg-tertiary)',padding:'0.65rem',borderRadius:'8px'}}><span style={{fontSize:'0.68rem',color:'var(--text-muted)',fontWeight:800}}>EXAMPLE INPUT</span><pre style={{fontSize:'0.78rem',whiteSpace:'pre-wrap',marginTop:'0.25rem'}}>{selectedCodingProblem.input}</pre></div><div style={{background:'#ecfdf5',padding:'0.65rem',borderRadius:'8px'}}><span style={{fontSize:'0.68rem',color:'#047857',fontWeight:800}}>EXAMPLE OUTPUT</span><pre style={{fontSize:'0.78rem',whiteSpace:'pre-wrap',marginTop:'0.25rem'}}>{selectedCodingProblem.output}</pre></div></div>
                  <p style={{fontSize:'0.78rem',color:'var(--text-muted)',marginBottom:'0.6rem'}}><strong>Constraints:</strong> {selectedCodingProblem.constraints}</p>
                  {hintVisible?<div style={{background:'#f5f3ff',border:'1px solid #ddd6fe',borderRadius:'9px',padding:'0.75rem',fontSize:'0.82rem',color:'#5b21b6'}}><strong>Hint:</strong> {selectedCodingProblem.hint}</div>:<button className="btn-auth" onClick={()=>setHintVisible(true)}><Sparkles size={14}/> Reveal Hint</button>}
                  <div style={{display:'flex',gap:'0.5rem',flexWrap:'wrap',marginTop:'0.75rem'}}>{selectedCodingProblem.leetcode ? <a href={selectedCodingProblem.leetcode} target="_blank" rel="noopener noreferrer" className="btn-auth" style={{textDecoration:'none',fontSize:'0.78rem'}}><BookOpen size={14}/> Practice on LeetCode</a> : <span className="badge badge-stipend">Original practice problem</span>}</div>
                </div>}

                {codingTab==='solution'&&<div style={{padding:'0.85rem'}}><div style={{display:'flex',gap:'0.5rem',marginBottom:'0.65rem',flexWrap:'wrap'}}><span className="badge badge-verified">Time: {selectedCodingProblem.time}</span><span className="badge badge-stipend">Space: {selectedCodingProblem.space}</span></div><p style={{fontSize:'0.82rem',color:'var(--text-secondary)',lineHeight:1.6,marginBottom:'0.65rem'}}>{selectedCodingProblem.approach}</p><pre style={{background:'#0f172a',color:'#e2e8f0',borderRadius:'9px',padding:'0.85rem',fontSize:'0.78rem',lineHeight:1.55,overflowX:'auto'}}>{selectedCodingProblem.solution}</pre></div>}

                {codingTab==='explanation'&&<div style={{padding:'0.85rem'}}><h3 style={{fontSize:'0.95rem',marginBottom:'0.55rem'}}>Clear Step-by-Step Explanation</h3><ol style={{paddingLeft:'1.15rem',color:'var(--text-secondary)',fontSize:'0.82rem',lineHeight:1.75}}>{selectedCodingProblem.approach.split('. ').filter(Boolean).map((step,index)=><li key={index}>{step.replace(/\.$/, '')}.</li>)}</ol><div style={{background:'var(--bg-tertiary)',border:'1px solid var(--border-light)',borderRadius:'9px',padding:'0.75rem',marginTop:'0.75rem',fontSize:'0.82rem',color:'var(--text-secondary)'}}><strong>Why this works:</strong> {selectedCodingProblem.explanation}</div></div>}

                <div style={{borderTop:'1px solid var(--border-light)',padding:'0.75rem'}}>
                  <Editor
                    height="280px"
                    language={{JavaScript:'javascript',Python:'python',C:'c','C++':'cpp',Java:'java','C#':'csharp'}[codeLanguage]}
                    theme="vs-dark"
                    value={code}
                    onChange={value=>setCode(value || '')}
                    options={{fontSize:14,minimap:{enabled:false},automaticLayout:true,scrollBeyondLastLine:false,wordWrap:'on',tabSize:2}}
                  />
                  <div style={{display:'grid',gridTemplateColumns:'minmax(180px,1fr) auto',gap:'0.5rem',alignItems:'end',marginTop:'0.6rem'}}>
                    <div><label style={{fontSize:'0.72rem',color:'var(--text-muted)',fontWeight:700}}>Custom Test Input</label><textarea className="input-field" value={customInput} onChange={e=>setCustomInput(e.target.value)} placeholder="Optional stdin" style={{padding:'0.55rem',minHeight:'55px',resize:'vertical'}} /></div>
                    <div style={{display:'flex',gap:'0.4rem',flexWrap:'wrap',justifyContent:'flex-end'}}>
                      <button className="btn-auth" onClick={()=>setCode(codingTemplates[codeLanguage])}><RotateCcw size={14}/> Reset</button>
                      <button className="btn-auth" onClick={toggleCodingBookmark}>{codingProgress.bookmarks.includes(selectedCodingProblem.id)?'★':'☆'} Bookmark</button>
                      <button className="btn-auth" disabled={isExecuting} onClick={()=>runCode(false)}><Play size={15}/> {isExecuting?'Running...':'Run'}</button>
                      <button className="btn-post-job" disabled={isExecuting} onClick={()=>runCode(true)}><CheckCircle2 size={15}/> Submit</button>
                    </div>
                  </div>
                  {submissionStatus&&<div style={{marginTop:'0.5rem',fontSize:'0.75rem',fontWeight:800,color:submissionStatus.startsWith('Accepted')?'#10b981':submissionStatus.includes('Error')?'#ef4444':'var(--brand-primary)'}}>{submissionStatus}</div>}
                  <pre style={{minHeight:'48px',marginTop:'0.5rem',padding:'0.65rem',background:'#0f172a',color:'#e2e8f0',borderRadius:'8px',fontSize:'0.78rem',whiteSpace:'pre-wrap'}}>{codeOutput || 'Run output will appear here.'}</pre>
                </div>
              </div>
            </div>

            <details className="card" style={{marginBottom:'0.75rem',padding:'0.75rem'}}>
              <summary style={{cursor:'pointer',fontWeight:800,fontSize:'0.88rem'}}>Explore DSA Topic Library</summary>
              <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))',gap:'0.55rem',marginTop:'0.75rem'}}>
                {Object.entries(DSA_TOPIC_LIBRARY).map(([category,topics])=>(
                  <div key={category} style={{border:'1px solid var(--border-light)',borderRadius:'9px',padding:'0.65rem',background:'var(--bg-secondary)'}}>
                    <strong style={{fontSize:'0.78rem',color:'var(--brand-primary)'}}>{category}</strong>
                    <div style={{display:'flex',flexWrap:'wrap',gap:'0.35rem',marginTop:'0.45rem'}}>{topics.map(topic=><button key={topic} onClick={()=>{setCodingTopic(topic);setCodingStatusTab('All Problems');}} style={{border:'1px solid var(--border-light)',borderRadius:'999px',background:'var(--bg-tertiary)',color:'var(--text-secondary)',padding:'0.25rem 0.5rem',fontSize:'0.67rem',cursor:'pointer'}}>{topic}</button>)}</div>
                  </div>
                ))}
              </div>
            </details>
          </div>
        )}

        {activeView === 'setup' && (
          <div className="card" style={{ maxWidth: '760px', margin: '0 auto' }}>
            <div style={{ marginBottom: '1.25rem' }}><span style={{ color: 'var(--brand-primary)', fontSize: '0.75rem', fontWeight: 800 }}>CONFIGURE SESSION</span><h1 style={{ fontSize: '1.55rem', marginTop: '0.2rem' }}>Create your mock interview</h1></div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(210px,1fr))', gap: '0.75rem' }}>
              {[['type','Interview type',['Technical','HR','Behavioral','Coding','Mixed']],['domain','Domain',DOMAINS],['level','Experience level',['Fresher','Intermediate','Experienced']],['difficulty','Difficulty',['Easy','Medium','Hard']],['questionCount','Questions',[5,10,15,20]],['duration','Duration (minutes)',[15,30,45]]].map(([key,label,options]) => (
                <div key={key}><label style={{ display:'block',fontSize:'0.78rem',fontWeight:700,marginBottom:'0.35rem' }}>{label}</label><select className="select-field" style={{ width:'100%' }} value={setup[key]} onChange={e => setSetup(prev => ({ ...prev,[key]: key === 'questionCount' || key === 'duration' ? Number(e.target.value) : e.target.value }))}>{options.map(option => <option key={option} value={option}>{option}</option>)}</select></div>
              ))}
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1.25rem' }}><button className="btn-post-job" onClick={startInterview}><Play size={16} /> Begin Interview</button></div>
          </div>
        )}

        {activeView === 'interview' && interview && !interview.finished && (
          <div className="card" style={{ maxWidth: '820px', margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.75rem' }}>
              <div><span style={{ color:'var(--brand-primary)',fontSize:'0.72rem',fontWeight:800 }}>{interview.type.toUpperCase()} INTERVIEW</span><h2 style={{ fontSize:'1.2rem' }}>{interview.domain}</h2></div>
              <div style={{ display:'flex',alignItems:'center',gap:'0.5rem' }}><Clock3 size={17} color="var(--brand-primary)" /><strong>{formatTime(Math.max(0, interview.duration * 60 - elapsed))}</strong></div>
            </div>
            <div style={{ height:'5px',background:'var(--bg-tertiary)',borderRadius:'999px',marginBottom:'1rem',overflow:'hidden' }}><div style={{ height:'100%',width:`${((interview.current + 1)/questions.length)*100}%`,background:'linear-gradient(90deg,#7c3aed,#2563eb)',transition:'width .3s' }} /></div>
            <div style={{ background:'linear-gradient(135deg,var(--bg-tertiary),var(--bg-secondary))',border:'1px solid var(--border-light)',borderRadius:'14px',padding:'1.25rem',marginBottom:'1rem' }}><span style={{ color:'var(--text-muted)',fontSize:'0.75rem',fontWeight:800 }}>Question {interview.current + 1} of {questions.length}</span><h3 style={{ marginTop:'0.4rem',fontSize:'1.05rem',lineHeight:1.55 }}>{questions[interview.current]}</h3></div>
            {interview.type === 'Coding' && <div style={{ marginBottom:'0.75rem' }}><button className="btn-auth" onClick={() => setHintVisible(!hintVisible)}><Sparkles size={15} /> {hintVisible ? 'Hide Hint' : 'Show Hint'}</button>{hintVisible && <p style={{ marginTop:'0.5rem',fontSize:'0.82rem',color:'var(--text-muted)' }}>Define the input and output first, then consider time complexity and edge cases before implementing.</p>}</div>}
            <textarea className="input-field" style={{ minHeight:'150px',padding:'0.85rem',resize:'vertical' }} placeholder="Type your answer here..." value={answer} onChange={e => setAnswer(e.target.value)} />
            <div style={{ display:'flex',justifyContent:'space-between',alignItems:'center',gap:'0.75rem',marginTop:'0.75rem',flexWrap:'wrap' }}>
              <button className="btn-auth" onClick={toggleListening}>{isListening ? <MicOff size={16} /> : <Mic size={16} />}{isListening ? ' Stop Voice' : ' Answer by Voice'}</button>
              <div style={{ display:'flex',gap:'0.5rem' }}><button className="btn-auth" onClick={() => submitAnswer(true)}><SkipForward size={16} /> Skip</button><button className="btn-post-job" disabled={!answer.trim()} onClick={() => submitAnswer(false)}><ArrowRight size={16} /> Submit Answer</button></div>
            </div>
          </div>
        )}

        {activeView === 'coding' && (
          <div>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:'0.75rem',flexWrap:'wrap',gap:'0.75rem'}}><div><span style={{color:'var(--brand-primary)',fontSize:'0.75rem',fontWeight:800}}>CODING PRACTICE</span><h1 style={{fontSize:'1.45rem'}}>Problem Library</h1></div>
              <a href="https://leetcode.com/problemset/" target="_blank" rel="noopener noreferrer" className="btn-auth" style={{textDecoration:'none'}}><BookOpen size={15}/> Open LeetCode</a>
            </div>

            <div className="card" style={{marginBottom:'0.55rem',padding:'0.75rem',display:'flex',justifyContent:'space-between',alignItems:'center',gap:'0.75rem',flexWrap:'wrap',background:'linear-gradient(135deg,var(--brand-light),var(--bg-secondary))'}}>
              {(() => { const dailyIndex = CODING_PROBLEM_LIBRARY.length ? Math.abs(new Date().setHours(0,0,0,0) / 86400000) % CODING_PROBLEM_LIBRARY.length : 0; const daily = CODING_PROBLEM_LIBRARY[dailyIndex] || CODING_PROBLEM_LIBRARY[0] || {id:0,title:'Coding Practice',topic:'General',difficulty:'Easy'}; return <><div><span style={{fontSize:'0.68rem',fontWeight:800,color:'var(--brand-primary)'}}>DAILY CHALLENGE • {new Date().toLocaleDateString()}</span><h3 style={{fontSize:'0.95rem',marginTop:'0.2rem'}}>{daily.id}. {daily.title}</h3><span style={{fontSize:'0.72rem',color:'var(--text-muted)'}}>{daily.topic} • {daily.difficulty}</span></div><button className="btn-post-job" onClick={()=>{setSelectedProblemId(daily.id);setCodingTab('description');}}>Solve Challenge <ArrowRight size={15}/></button></>; })()}
            </div>

            <div style={{display:'flex',gap:'0.35rem',overflowX:'auto',marginBottom:'0.55rem'}}>
              {['All Problems','Easy','Medium','Hard','Solved','Unsolved','Bookmarked'].map(tab=><button key={tab} onClick={()=>setCodingStatusTab(tab)} className="btn-auth" style={{whiteSpace:'nowrap',padding:'0.45rem 0.7rem',background:codingStatusTab===tab?'var(--brand-primary)':'var(--bg-secondary)',color:codingStatusTab===tab?'white':'var(--text-secondary)',borderColor:codingStatusTab===tab?'var(--brand-primary)':'var(--border-light)'}}>{tab}</button>)}
            </div>
            <div className="card" style={{padding:'0.75rem',marginBottom:'0.75rem',display:'grid',gridTemplateColumns:'minmax(180px,1.5fr) minmax(130px,.7fr) minmax(130px,.7fr) minmax(130px,.7fr) minmax(110px,.5fr)',gap:'0.6rem'}}>
              <input className="input-field"
                style={{paddingLeft:'1rem'}}
                placeholder="Search problems or topics..."
                value={codingSearch}
                onChange={e=>setCodingSearch(e.target.value)}
              />
              <select className="select-field" value={codingDifficulty} onChange={e=>setCodingDifficulty(e.target.value)}>
                <option>All</option>
                <option>Easy</option>
                <option>Medium</option>
                <option>Hard</option>
              </select>
              <select className="select-field" value={codingTopic} onChange={e=>setCodingTopic(e.target.value)}><option>All</option>{[...new Set(CODING_PROBLEM_LIBRARY.map(problem=>problem.topic))].map(topic=><option key={topic}>{topic}</option>)}</select>
              <select className="select-field" value={codingCompany} onChange={e=>setCodingCompany(e.target.value)}><option>All</option>{[...new Set(CODING_PROBLEM_LIBRARY.flatMap(problem=>problem.companies))].sort().map(company=><option key={company}>{company}</option>)}</select>
              <select className="select-field" value={codingSort} onChange={e=>setCodingSort(e.target.value)}><option>Number</option><option>Difficulty</option></select>
            </div>

            <div style={{display:'grid',gridTemplateColumns:'minmax(220px,.55fr) minmax(380px,1.45fr)',gap:'0.75rem'}}>
              <div className="card" style={{padding:'0.55rem',maxHeight:'690px',overflowY:'auto'}}>
                <div style={{display:'flex',justifyContent:'space-between',padding:'0.35rem 0.45rem 0.6rem'}}><strong style={{fontSize:'0.82rem'}}>Problems</strong><span style={{fontSize:'0.72rem',color:'var(--text-muted)'}}>{filteredCodingProblems.length} listed</span></div>
                {filteredCodingProblems.map(problem=>{
                  const selected=problem.id===selectedProblemId;
                  const difficultyColor=problem.difficulty==='Easy'?'#10b981':problem.difficulty==='Medium'?'#f59e0b':'#ef4444';
                  return (
                    <button
                      key={problem.id}
                      onClick={() => { setSelectedProblemId(problem.id); setCodingTab('description'); setHintVisible(false); setCodeOutput(''); }}
                      style={{ width: '100%', textAlign: 'left', border: selected ? '1px solid var(--brand-primary)' : '1px solid var(--border-light)', borderRadius: '9px', background: selected ? 'var(--brand-light)' : 'var(--bg-secondary)', padding: '0.65rem', marginBottom: '0.45rem', cursor: 'pointer', color: 'var(--text-primary)' }}
                    >
                      <div style={{display:'flex',justifyContent:'space-between',gap:'0.5rem'}}><strong style={{fontSize:'0.82rem'}}>{problem.id}. {problem.title}</strong><span style={{fontSize:'0.68rem',color:difficultyColor,fontWeight:800}}>{problem.difficulty}</span></div>
                      <div style={{display:'flex',justifyContent:'space-between',marginTop:'0.35rem',fontSize:'0.69rem',color:'var(--text-muted)'}}><span>{problem.topic}</span><span>{problem.acceptance} accepted</span></div>
                    </button>
                  );
                })}
                {!filteredCodingProblems.length&&<p style={{padding:'1rem',fontSize:'0.82rem',color:'var(--text-muted)',textAlign:'center'}}>No problems match your filters.</p>}
              </div>

              <div className="card" style={{padding:'0',overflow:'hidden'}}>
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'0.75rem 0.85rem',borderBottom:'1px solid var(--border-light)',flexWrap:'wrap',gap:'0.5rem'}}><div><h2 style={{fontSize:'1.05rem'}}>{selectedCodingProblem.id}. {selectedCodingProblem.title}</h2><span style={{fontSize:'0.72rem',color:selectedCodingProblem.difficulty==='Easy'?'#10b981':selectedCodingProblem.difficulty==='Medium'?'#f59e0b':'#ef4444',fontWeight:800}}>{selectedCodingProblem.difficulty}</span><span style={{fontSize:'0.72rem',color:'var(--text-muted)',marginLeft:'0.6rem'}}>{selectedCodingProblem.topic}</span></div>
                  <select className="select-field" value={codeLanguage} onChange={e=>{setCodeLanguage(e.target.value);setCode(codingTemplates[e.target.value]);setCodeOutput('');}}>{Object.keys(codingTemplates).map(language=><option key={language}>{language}</option>)}</select>
                </div>

                <div style={{display:'flex',gap:'0.25rem',padding:'0.5rem 0.75rem',borderBottom:'1px solid var(--border-light)',overflowX:'auto'}}>{[['description','Description'],['solution','Solution'],['explanation','Explanation']].map(([id,label])=><button key={id} onClick={()=>setCodingTab(id)} style={{border:'none',borderRadius:'7px',padding:'0.42rem 0.65rem',cursor:'pointer',background:codingTab===id?'var(--brand-primary)':'transparent',color:codingTab===id?'white':'var(--text-secondary)',fontSize:'0.78rem',fontWeight:700}}>{label}</button>)}</div>

                {codingTab==='description'&&<div style={{padding:'0.85rem'}}>
                  <p style={{fontSize:'0.86rem',color:'var(--text-secondary)',lineHeight:1.65}}>{selectedCodingProblem.problem}</p>
                  <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(180px,1fr))',gap:'0.55rem',margin:'0.75rem 0'}}><div style={{background:'var(--bg-tertiary)',padding:'0.65rem',borderRadius:'8px'}}><span style={{fontSize:'0.68rem',color:'var(--text-muted)',fontWeight:800}}>EXAMPLE INPUT</span><pre style={{fontSize:'0.78rem',whiteSpace:'pre-wrap',marginTop:'0.25rem'}}>{selectedCodingProblem.input}</pre></div><div style={{background:'#ecfdf5',padding:'0.65rem',borderRadius:'8px'}}><span style={{fontSize:'0.68rem',color:'#047857',fontWeight:800}}>EXAMPLE OUTPUT</span><pre style={{fontSize:'0.78rem',whiteSpace:'pre-wrap',marginTop:'0.25rem'}}>{selectedCodingProblem.output}</pre></div></div>
                  <p style={{fontSize:'0.78rem',color:'var(--text-muted)',marginBottom:'0.6rem'}}><strong>Constraints:</strong> {selectedCodingProblem.constraints}</p>
                  {hintVisible?<div style={{background:'#f5f3ff',border:'1px solid #ddd6fe',borderRadius:'9px',padding:'0.75rem',fontSize:'0.82rem',color:'#5b21b6'}}><strong>Hint:</strong> {selectedCodingProblem.hint}</div>:<button className="btn-auth" onClick={()=>setHintVisible(true)}><Sparkles size={14}/> Reveal Hint</button>}
                  <div style={{display:'flex',gap:'0.5rem',flexWrap:'wrap',marginTop:'0.75rem'}}>{selectedCodingProblem.leetcode ? <a href={selectedCodingProblem.leetcode} target="_blank" rel="noopener noreferrer" className="btn-auth" style={{textDecoration:'none',fontSize:'0.78rem'}}><BookOpen size={14}/> Practice on LeetCode</a> : <span className="badge badge-stipend">Original practice problem</span>}</div>
                </div>}

                {codingTab==='solution'&&<div style={{padding:'0.85rem'}}><div style={{display:'flex',gap:'0.5rem',marginBottom:'0.65rem',flexWrap:'wrap'}}><span className="badge badge-verified">Time: {selectedCodingProblem.time}</span><span className="badge badge-stipend">Space: {selectedCodingProblem.space}</span></div><p style={{fontSize:'0.82rem',color:'var(--text-secondary)',lineHeight:1.6,marginBottom:'0.65rem'}}>{selectedCodingProblem.approach}</p><pre style={{background:'#0f172a',color:'#e2e8f0',borderRadius:'9px',padding:'0.85rem',fontSize:'0.78rem',lineHeight:1.55,overflowX:'auto'}}>{selectedCodingProblem.solution}</pre></div>}

                {codingTab==='explanation'&&<div style={{padding:'0.85rem'}}><h3 style={{fontSize:'0.95rem',marginBottom:'0.55rem'}}>Clear Step-by-Step Explanation</h3><ol style={{paddingLeft:'1.15rem',color:'var(--text-secondary)',fontSize:'0.82rem',lineHeight:1.75}}>{selectedCodingProblem.approach.split('. ').filter(Boolean).map((step,index)=><li key={index}>{step.replace(/\.$/, '')}.</li>)}</ol><div style={{background:'var(--bg-tertiary)',border:'1px solid var(--border-light)',borderRadius:'9px',padding:'0.75rem',marginTop:'0.75rem',fontSize:'0.82rem',color:'var(--text-secondary)'}}><strong>Why this works:</strong> {selectedCodingProblem.explanation}</div></div>}

                <div style={{borderTop:'1px solid var(--border-light)',padding:'0.75rem'}}>
                  <Editor
                    height="280px"
                    language={{JavaScript:'javascript',Python:'python',C:'c','C++':'cpp',Java:'java','C#':'csharp'}[codeLanguage]}
                    theme="vs-dark"
                    value={code}
                    onChange={value=>setCode(value || '')}
                    options={{fontSize:14,minimap:{enabled:false},automaticLayout:true,scrollBeyondLastLine:false,wordWrap:'on',tabSize:2}}
                  />
                  <div style={{display:'grid',gridTemplateColumns:'minmax(180px,1fr) auto',gap:'0.5rem',alignItems:'end',marginTop:'0.6rem'}}>
                    <div><label style={{fontSize:'0.72rem',color:'var(--text-muted)',fontWeight:700}}>Custom Test Input</label><textarea className="input-field" value={customInput} onChange={e=>setCustomInput(e.target.value)} placeholder="Optional stdin" style={{padding:'0.55rem',minHeight:'55px',resize:'vertical'}} /></div>
                    <div style={{display:'flex',gap:'0.4rem',flexWrap:'wrap',justifyContent:'flex-end'}}>
                      <button className="btn-auth" onClick={()=>setCode(codingTemplates[codeLanguage])}><RotateCcw size={14}/> Reset</button>
                      <button className="btn-auth" onClick={toggleCodingBookmark}>{codingProgress.bookmarks.includes(selectedCodingProblem.id)?'★':'☆'} Bookmark</button>
                      <button className="btn-auth" disabled={isExecuting} onClick={()=>runCode(false)}><Play size={15}/> {isExecuting?'Running...':'Run'}</button>
                      <button className="btn-post-job" disabled={isExecuting} onClick={()=>runCode(true)}><CheckCircle2 size={15}/> Submit</button>
                    </div>
                  </div>
                  {submissionStatus&&<div style={{marginTop:'0.5rem',fontSize:'0.75rem',fontWeight:800,color:submissionStatus.startsWith('Accepted')?'#10b981':submissionStatus.includes('Error')?'#ef4444':'var(--brand-primary)'}}>{submissionStatus}</div>}
                  <pre style={{minHeight:'48px',marginTop:'0.5rem',padding:'0.65rem',background:'#0f172a',color:'#e2e8f0',borderRadius:'8px',fontSize:'0.78rem',whiteSpace:'pre-wrap'}}>{codeOutput || 'Run output will appear here.'}</pre>
                </div>
              </div>
            </div>

            <details className="card" style={{marginBottom:'0.75rem',padding:'0.75rem'}}>
              <summary style={{cursor:'pointer',fontWeight:800,fontSize:'0.88rem'}}>Explore DSA Topic Library</summary>
              <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))',gap:'0.55rem',marginTop:'0.75rem'}}>
                {Object.entries(DSA_TOPIC_LIBRARY).map(([category,topics])=>(
                  <div key={category} style={{border:'1px solid var(--border-light)',borderRadius:'9px',padding:'0.65rem',background:'var(--bg-secondary)'}}>
                    <strong style={{fontSize:'0.78rem',color:'var(--brand-primary)'}}>{category}</strong>
                    <div style={{display:'flex',flexWrap:'wrap',gap:'0.35rem',marginTop:'0.45rem'}}>{topics.map(topic=><button key={topic} onClick={()=>{setCodingTopic(topic);setCodingStatusTab('All Problems');}} style={{border:'1px solid var(--border-light)',borderRadius:'999px',background:'var(--bg-tertiary)',color:'var(--text-secondary)',padding:'0.25rem 0.5rem',fontSize:'0.67rem',cursor:'pointer'}}>{topic}</button>)}</div>
                  </div>
                ))}
              </div>
            </details>
          </div>
        )}

        {activeView === 'assistant' && (
          <div className="card" style={{maxWidth:'820px',height:'620px',margin:'0 auto',display:'flex',flexDirection:'column',padding:'0',overflow:'hidden'}}>
            <div style={{padding:'1rem',borderBottom:'1px solid var(--border-light)',display:'flex',alignItems:'center',gap:'0.6rem'}}><div style={{width:'36px',height:'36px',borderRadius:'50%',background:'var(--brand-primary)',color:'white',display:'flex',alignItems:'center',justifyContent:'center'}}><Sparkles size={17}/></div><div><strong>InterviewMate Assistant</strong><div style={{fontSize:'0.72rem',color:'#10b981'}}>Ready to help</div></div></div>
            <div style={{flex:1,padding:'1rem',overflowY:'auto',background:'var(--bg-tertiary)',display:'flex',flexDirection:'column',gap:'0.75rem'}}>{assistantMessages.map((message,index) => <div key={index} style={{alignSelf:message.sender==='user'?'flex-end':'flex-start',maxWidth:'82%',background:message.sender==='user'?'var(--brand-primary)':'var(--bg-secondary)',color:message.sender==='user'?'white':'var(--text-primary)',border:'1px solid var(--border-light)',borderRadius:message.sender==='user'?'14px 14px 3px 14px':'14px 14px 14px 3px',padding:'0.75rem 0.9rem',fontSize:'0.86rem',lineHeight:1.55}}>{message.text}</div>)}</div>
            <div style={{padding:'0.75rem',borderTop:'1px solid var(--border-light)',display:'flex',gap:'0.5rem'}}><input className="input-field" style={{paddingLeft:'1rem'}} placeholder="Ask about an interview question or concept..." value={assistantInput} onChange={e=>setAssistantInput(e.target.value)} onKeyDown={e=>{if(e.key==='Enter')sendAssistant();}}/><button className="btn-post-job" onClick={sendAssistant}><Send size={16}/></button></div>
          </div>
        )}

        {activeView === 'history' && (
          <div className="card"><h1 style={{fontSize:'1.45rem',marginBottom:'1rem'}}>Interview History</h1>{history.length ? history.map(item => <button key={item.id} onClick={() => { setInterview({ finished:true,report:item }); setActiveView('report'); }} style={{width:'100%',display:'flex',justifyContent:'space-between',alignItems:'center',border:'1px solid var(--border-light)',borderRadius:'10px',background:'var(--bg-secondary)',padding:'0.85rem',marginBottom:'0.55rem',cursor:'pointer',color:'var(--text-primary)',textAlign:'left'}}><div><strong>{item.type} • {item.domain}</strong><div style={{fontSize:'0.72rem',color:'var(--text-muted)',marginTop:'0.2rem'}}>{new Date(item.date).toLocaleString()} • {item.difficulty}</div></div><div style={{display:'flex',alignItems:'center',gap:'0.6rem'}}><strong style={{color:'var(--brand-primary)',fontSize:'1.1rem'}}>{item.overall}%</strong><RotateCcw size={16}/></div></button>) : <p style={{color:'var(--text-muted)',fontSize:'0.85rem'}}>No completed interviews yet.</p>}</div>
        )}

        {activeView === 'report' && interview?.report && (
          <div>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-end',marginBottom:'1rem',flexWrap:'wrap',gap:'0.75rem'}}><div><span style={{color:'var(--brand-primary)',fontSize:'0.75rem',fontWeight:800}}>PERFORMANCE REPORT</span><h1 style={{fontSize:'1.55rem'}}>{interview.report.domain} Interview</h1></div><button className="btn-post-job" onClick={() => setActiveView('setup')}><RotateCcw size={16}/> Retake Interview</button></div>
            <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(180px,1fr))',gap:'0.75rem',marginBottom:'0.75rem'}}><div className="card" style={{textAlign:'center'}}><Trophy size={24} color="#f59e0b"/><strong style={{display:'block',fontSize:'2rem',marginTop:'0.35rem'}}>{interview.report.overall}%</strong><span style={{color:'var(--text-muted)',fontSize:'0.75rem'}}>Overall score</span></div><div className="card"><span style={{fontSize:'0.75rem',color:'var(--text-muted)'}}>Technical knowledge</span><strong style={{display:'block',margin:'0.25rem 0'}}>{interview.report.technical}%</strong><div style={{height:'7px',background:'var(--bg-tertiary)',borderRadius:'999px'}}><div style={{height:'100%',width:`${interview.report.technical}%`,background:'#2563eb',borderRadius:'999px'}}/></div></div><div className="card"><span style={{fontSize:'0.75rem',color:'var(--text-muted)'}}>Communication</span><strong style={{display:'block',margin:'0.25rem 0'}}>{interview.report.communication}%</strong><div style={{height:'7px',background:'var(--bg-tertiary)',borderRadius:'999px'}}><div style={{height:'100%',width:`${interview.report.communication}%`,background:'#8b5cf6',borderRadius:'999px'}}/></div></div></div>
            <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))',gap:'0.75rem',marginBottom:'0.75rem'}}><div className="card"><h3 style={{display:'flex',alignItems:'center',gap:'0.4rem',marginBottom:'0.6rem'}}><CheckCircle2 size={17} color="#10b981"/>Strengths</h3><p style={{fontSize:'0.85rem',color:'var(--text-secondary)'}}>{interview.report.strengths}</p></div><div className="card"><h3 style={{display:'flex',alignItems:'center',gap:'0.4rem',marginBottom:'0.6rem'}}><AlertTriangle size={17} color="#f59e0b"/>Areas to improve</h3><p style={{fontSize:'0.85rem',color:'var(--text-secondary)'}}>{interview.report.weaknesses}</p></div></div>
            <div className="card" style={{marginBottom:'0.75rem'}}><h3 style={{marginBottom:'0.75rem'}}>Personalized learning plan</h3>{interview.report.recommendations.map(item => <div key={item} style={{display:'flex',alignItems:'center',gap:'0.5rem',padding:'0.55rem 0',borderTop:'1px solid var(--border-light)',fontSize:'0.85rem'}}><Target size={15} color="var(--brand-primary)"/> {item}</div>)}</div>
            <div className="card"><h3 style={{marginBottom:'0.75rem'}}>Question-by-question scores</h3>{interview.report.responses.map((response,index) => <div key={index} style={{borderTop:'1px solid var(--border-light)',padding:'0.65rem 0'}}><div style={{display:'flex',justifyContent:'space-between',gap:'0.75rem'}}><strong style={{fontSize:'0.82rem',maxWidth:'85%'}}>Q{index+1}: {response.question}</strong><strong style={{color:response.evaluation.score>=7?'#10b981':'#f59e0b'}}>{response.evaluation.score}/10</strong></div><p style={{fontSize:'0.78rem',color:'var(--text-muted)',marginTop:'0.35rem'}}>{response.evaluation.feedback.join(' ')}</p></div>)}</div>
          </div>
        )}

        {activeView === 'profile' && (
          <div className="card" style={{maxWidth:'620px',margin:'0 auto'}}><h1 style={{fontSize:'1.45rem',marginBottom:'1rem'}}>Candidate Profile</h1><div style={{display:'flex',alignItems:'center',gap:'0.85rem',border:'1px solid var(--border-light)',borderRadius:'12px',padding:'1rem',marginBottom:'1rem'}}><div style={{width:'54px',height:'54px',borderRadius:'50%',background:'linear-gradient(135deg,#7c3aed,#2563eb)',color:'white',display:'flex',alignItems:'center',justifyContent:'center',fontWeight:800,fontSize:'1.2rem'}}>{(user?.name || 'Candidate').charAt(0)}</div><div><strong>{user?.name || 'Candidate'}</strong><div style={{fontSize:'0.78rem',color:'var(--text-muted)'}}>{user?.email || 'Sign in to personalize your profile'}</div></div></div><div style={{display:'grid',gridTemplateColumns:'repeat(2,minmax(0,1fr))',gap:'0.75rem'}}><div className="card"><span style={{fontSize:'0.75rem',color:'var(--text-muted)'}}>Interviews completed</span><strong style={{display:'block',fontSize:'1.35rem'}}>{history.length}</strong></div><div className="card"><span style={{fontSize:'0.75rem',color:'var(--text-muted)'}}>Average score</span><strong style={{display:'block',fontSize:'1.35rem'}}>{average || 0}%</strong></div></div></div>
        )}
      </main>

      <style>{`@media (max-width: 900px){.interview-mate-layout{grid-template-columns:1fr!important}.interview-mate-layout aside{position:static!important;display:flex!important;overflow-x:auto;gap:.35rem}.interview-mate-layout aside>div{display:none}.interview-mate-layout aside button{width:auto!important;white-space:nowrap}} @media (max-width:560px){.interview-mate-layout aside button span{display:none!important}}`}</style>
    </div>
  );
}
