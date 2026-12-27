# មេរៀន Microsoft SQL Server ពេញលេញជាភាសាខ្មែរ (MS SQL Server Khmer Tutorials)

គម្រោងគេហទំព័រ HTML ពេញលេញ និងលម្អិតសម្រាប់សិក្សា **Microsoft SQL Server (T-SQL)** ជាភាសាខ្មែរ ចាប់ពីកម្រិតមូលដ្ឋានរហូតដល់កម្រិតខ្ពស់ និងការគ្រប់គ្រងប្រព័ន្ធ (DBA)។

## មាតិកាសង្ខេប (៦ ផ្នែក • ២០ មេរៀន)

- **ផ្នែកទី ១៖ មូលដ្ឋានគ្រឹះនៃ MS SQL Server** — RDBMS, Editions, System Databases, ការដំឡើង និង Database គំរូ `ShopKH`, **ការដំឡើង និងដំណើរការ MS SQL Server ជាមួយ Docker & Docker Compose**, ប្រភេទទិន្នន័យ និងការគាំទ្រអក្សរខ្មែរ Unicode (`NVARCHAR` & `N'...'`)
- **ផ្នែកទី ២៖ ការបង្កើតរចនាសម្ព័ន្ធ និងការគ្រប់គ្រងទិន្នន័យ (DDL & DML)** — `CREATE/ALTER/DROP`, Constraints & Normalization (1NF–3NF), `INSERT/UPDATE/DELETE/MERGE`
- **ផ្នែកទី ៣៖ ការទាញយក និងវិភាគទិន្នន័យ (DQL & Advanced Querying)** — `SELECT/WHERE/ORDER BY`, Pagination, SQL Joins & Set Operators, `GROUP BY/HAVING`, Subqueries, CTEs (Recursive CTE) & `PIVOT`, **Window Functions ពេញលេញ និងលម្អិត** (Ranking, `LAG`/`LEAD`, `FIRST_VALUE`/`LAST_VALUE`, `ROWS` vs `RANGE` Frame Clauses, Moving Average, SQL Server 2022 Named `WINDOW` & POC Index)
- **ផ្នែកទី ៤៖ ការសរសេរកម្មវិធី T-SQL (Programmability)** — Views & Indexed Views, T-SQL Scripting & Stored Procedures, User-Defined Functions & Triggers, Transactions (ACID), Error Handling & Concurrency
- **ផ្នែកទី ៥៖ ការបង្កើនល្បឿន សុវត្ថិភាព និងការគ្រប់គ្រងប្រព័ន្ធ (Performance & DBA)** — B-Tree Indexes, Execution Plans & SARGable Queries, Logins/Users/Roles & Data Masking, Backup & Point-in-Time Restore
- **ផ្នែកទី ៦៖ គម្រោងជាក់ស្តែង និងឯកសារយោងរហ័ស** — ប្រព័ន្ធ Checkout/POS ជាមួយ Table-Valued Parameter & Transaction + តារាងសង្ខេបពាក្យបញ្ជា T-SQL និង Docker CLI

## របៀបបើកប្រើប្រាស់

1. **បើកផ្ទាល់ (Offline)៖** ចុចពីរដងលើឯកសារ `index.html` នៅក្នុងកម្មវិធីរុករក (Chrome, Edge, Firefox, Safari) — មិនចាំបាច់ដំឡើង Node.js ឬ Build Tool ណាមួយឡើយ។
2. **ឬបើកតាម Local Server៖**
   ```bash
   python3 -m http.server 8080
   ```
   រួចចូលទៅកាន់ `http://localhost:8080`។

## រចនាសម្ព័ន្ធគម្រោង

```text
sql-server-tutorials/
├── index.html
├── README.md
├── css/
│   └── styles.css
└── js/
    ├── sql-highlight.js
    ├── app.js
    └── data/
        ├── part1-foundations.js
        ├── part2-ddl-dml.js
        ├── part3-querying.js
        ├── part4-programmability.js
        ├── part5-performance-admin.js
        └── part6-capstone.js
```
