Node,Unit Name,Predecessors,Successors

1,Main,(None),"isValidDate, getNextDate, getPreviousDate, getDayOfWeek, getZodiacSign, lastDayOfMonth, friday13th"
2,isValidDate,Main,(None)
3,getNextDate,Main,(None)
4,getDayOfWeek,Main,(None)
5,getZodiacSign,Main,(None)
6,lastDayOfMonth,"Main, getPreviousDate",(None)
7,friday13th,Main,(None)
8,getPreviousDate,Main,lastDayOfMonth

Call Graph for Main Function:
Main
├── isValidDate
├── getNextDate
├── getPreviousDate
│   └── lastDayOfMonth
├── getDayOfWeek
├── getZodiacSign
├── lastDayOfMonth
└── friday13th

Run the Application: node runner.js

Run Unit & Coverage Tests: npm run test

Run Integration Tests: npm run test:integration
