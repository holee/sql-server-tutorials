(function () {
  "use strict";
  window.SQL_COURSE_PARTS = window.SQL_COURSE_PARTS || [];

  window.SQL_COURSE_PARTS.push({
    id: "part-3",
    partNumber: "ផ្នែកទី ៣",
    title: "ការទាញយក និងវិភាគទិន្នន័យ (DQL & Advanced Querying)",
    description: "ជំនាញស្នូលនៃការសរសេរ Query៖ SELECT, Filtering, Pagination, Joins, Aggregate Functions, GROUP BY, Subqueries, CTE, Window Functions និង PIVOT។",
    lessons: [
      {
        id: "08-select-where-orderby",
        number: 8,
        shortTitle: "SELECT, WHERE, ORDER BY & Pagination",
        title: "មេរៀនទី ៨៖ ការទាញយកទិន្នន័យមូលដ្ឋាន (SELECT, WHERE, ORDER BY)",
        level: "កម្រិតមូលដ្ឋាន",
        duration: "២៥ នាទី",
        summary: "យល់ពីលំដាប់ដំណើរការជាក់ស្តែងនៃ Query (Logical Processing Order), ការច្រោះទិន្នន័យដោយ WHERE, LIKE, IN, BETWEEN, NULL និងការបែងចែកទំព័រ OFFSET/FETCH។",
        objectives: [
          "យល់ច្បាស់ពីលំដាប់ដំណើរការ Query (FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY)",
          "ច្រោះទិន្នន័យដោយប្រើ AND, OR, IN, BETWEEN, LIKE និង IS NULL",
          "តម្រៀបលទ្ធផលជាមួយ ORDER BY និងប្រើ TOP / DISTINCT",
          "បង្កើត Pagination សម្រាប់គេហទំព័រដោយប្រើ OFFSET ... FETCH NEXT"
        ],
        sections: [
          {
            id: "logical-query-order",
            heading: "១. លំដាប់ដំណើរការជាក់ស្តែងនៃ SELECT (Logical Query Processing)",
            blocks: [
              {
                type: "p",
                html: "អ្នកសរសេរ SQL ជាច្រើនឆ្ងល់ថា ហេតុអ្វីប្រើឈ្មោះ Alias ដែលបង្កើតក្នុង <code>SELECT</code> យកទៅដាក់ក្នុង <code>WHERE</code> មិនបាន ប៉ុន្តែដាក់ក្នុង <code>ORDER BY</code> បាន? ចម្លើយគឺដោយសារ <strong>លំដាប់ដែល SQL Server ប្រតិបត្តិ ខុសពីលំដាប់ដែលយើងសរសេរ</strong>៖"
              },
              {
                type: "table",
                caption: "លំដាប់សរសេរ ធៀបនឹងលំដាប់ដំណើរការរបស់ SQL Server",
                headers: ["លំដាប់ដំណើរការ", "ឃ្លា (Clause)", "តួនាទី"],
                rows: [
                  ["ទី ១", "<code>FROM / JOIN</code>", "កំណត់តារាងប្រភព និងភ្ជាប់តារាងចូលគ្នា"],
                  ["ទី ២", "<code>WHERE</code>", "ច្រោះជួរដេកមុនពេលចងក្រុម (មិនទាន់ស្គាល់ Alias ពី SELECT ទេ)"],
                  ["ទី ៣", "<code>GROUP BY</code>", "ចងក្រុមទិន្នន័យតាម Column"],
                  ["ទី ៤", "<code>HAVING</code>", "ច្រោះក្រុមបន្ទាប់ពីគណនា Aggregate"],
                  ["ទី ៥", "<code>SELECT</code>", "ជ្រើសរើស Columns, គណនា Expression, បង្កើត Aliases, <code>DISTINCT</code>"],
                  ["ទី ៦", "<code>ORDER BY</code>", "តម្រៀបលទ្ធផល (ស្គាល់ Aliases ពី SELECT ហើយ)"],
                  ["ទី ៧", "<code>OFFSET / FETCH</code> ឬ <code>TOP</code>", "កំណត់ចំនួនជួរដែលត្រូវបង្ហាញ"]
                ]
              }
            ]
          },
          {
            id: "filtering-where",
            heading: "២. ការច្រោះទិន្នន័យជាមួយ WHERE, LIKE, IN, BETWEEN និង NULL",
            blocks: [
              {
                type: "code",
                caption: "ឧទាហរណ៍ការច្រោះទិន្នន័យចម្រុះលើ Database ShopKH",
                lang: "T-SQL",
                code: `USE ShopKH;
GO

-- ១. ជ្រើសរើស Column ជាក់លាក់ (ជៀសវាង SELECT * ក្នុងកម្មវិធីពិត)
SELECT
    ProductID,
    ProductName,
    UnitPrice,
    StockQty,
    UnitPrice * StockQty AS StockValue   -- គណនាតម្លៃស្តុកសរុប
FROM dbo.Products
WHERE IsActive = 1
  AND UnitPrice BETWEEN 50 AND 1200      -- តម្លៃចន្លោះ 50 ដល់ 1200 (រួមទាំងសងខាង)
ORDER BY UnitPrice DESC;

-- ២. ប្រើ IN និង LIKE ជាមួយអក្សរខ្មែរ Unicode (N'...')
SELECT CustomerID, FullName, City, Phone
FROM dbo.Customers
WHERE City IN (N'ភ្នំពេញ', N'សៀមរាប')
  AND FullName LIKE N'%សុ%'             -- % តំណាងឱ្យតួអក្សរ 0 ឬច្រើន
ORDER BY FullName ASC;

-- ៣. ការប្រៀបធៀប NULL (ហាមប្រើ = NULL ត្រូវប្រើ IS NULL ឬ IS NOT NULL)
SELECT ProductID, ProductName
FROM dbo.Products
WHERE ProductName IS NOT NULL;

-- ៤. DISTINCT ទាញយកឈ្មោះខេត្ត/ក្រុងកុំឱ្យស្ទួន
SELECT DISTINCT City
FROM dbo.Customers;`
              },
              {
                type: "callout",
                variant: "important",
                title: "ប្រយ័ត្នជាមួយ NULL និង Three-Valued Logic!",
                html: "<p>នៅក្នុង SQL តម្លៃ <code>NULL</code> មានន័យថា <strong>«មិនដឹង» (Unknown)</strong> មិនមែនលេខ 0 ឬអក្សរទទេ <code>''</code> ទេ។ ដូច្នេះ <code>WHERE Phone = NULL</code> នឹងមិនត្រឡប់ទិន្នន័យអ្វីសោះ! ត្រូវប្រើ <code>WHERE Phone IS NULL</code> ឬ <code>IS NOT NULL</code> ជានិច្ច។</p>"
              }
            ]
          },
          {
            id: "top-and-pagination",
            heading: "៣. ការប្រើ TOP និង Pagination (OFFSET ... FETCH NEXT)",
            blocks: [
              {
                type: "code",
                caption: "ទាញយកទំនិញថ្លៃបំផុត ៣ មុខ និងការបែងចែកទំព័រ (Pagination)",
                lang: "T-SQL",
                code: `-- ទំនិញថ្លៃបំផុត ៣ មុខ (TOP 3)
SELECT TOP (3) ProductName, UnitPrice
FROM dbo.Products
ORDER BY UnitPrice DESC;

-- Pagination សម្រាប់ API / Web (ឧ. ទំព័រទី ២, ១ ទំព័រមាន ៣ ទំនិញ)
DECLARE @PageNumber INT = 2;
DECLARE @PageSize   INT = 3;

SELECT ProductID, ProductName, UnitPrice
FROM dbo.Products
ORDER BY ProductID ASC                     -- ចាំបាច់ត្រូវមាន ORDER BY ជានិច្ច
OFFSET (@PageNumber - 1) * @PageSize ROWS
FETCH NEXT @PageSize ROWS ONLY;`
              }
            ]
          }
        ],
        quiz: [
          {
            question: "ហេតុអ្វីបានជាការសរសេរ SELECT UnitPrice * 1.1 AS NewPrice FROM Products WHERE NewPrice > 100 បង្ហាញ Error Invalid column name 'NewPrice'?",
            options: [
              "ដោយសារប្រើសញ្ញា * មិនត្រឹមត្រូវ",
              "ដោយសារឃ្លា WHERE ដំណើរការមុនឃ្លា SELECT ដូច្នេះវាមិនទាន់ស្គាល់ Alias NewPrice ទេ",
              "ដោយសារ SQL Server មិនគាំទ្រ AS",
              "ដោយសារខ្វះ ORDER BY"
            ],
            answerIndex: 1,
            explanation: "តាមលំដាប់ Logical Query Processing ឃ្លា FROM និង WHERE ដំណើរការមុន SELECT។ ដូច្នេះ Alias ដែលបង្កើតក្នុង SELECT អាចប្រើបានតែក្នុង ORDER BY ប៉ុណ្ណោះ (ឬប្រើ CTE/Subquery)។"
          }
        ]
      },
      {
        id: "09-joins-and-set-operators",
        number: 9,
        shortTitle: "SQL JOINS និង Set Operators",
        title: "មេរៀនទី ៩៖ ការភ្ជាប់តារាងច្រើនចូលគ្នា (SQL JOINS & Set Operators)",
        level: "កម្រិតមូលដ្ឋាន",
        duration: "៣០ នាទី",
        summary: "ស្ទាត់ជំនាញ INNER JOIN, LEFT JOIN, RIGHT JOIN, FULL OUTER JOIN, CROSS JOIN, SELF JOIN និង Set Operators (UNION, UNION ALL, INTERSECT, EXCEPT)។",
        objectives: [
          "យល់ច្បាស់ពីប្រភេទ JOIN ទាំង ៦ តាមរយៈដ្យាក្រាម និងឧទាហរណ៍ជាក់ស្តែង",
          "ភ្ជាប់តារាងច្រើនជាង ២ ចូលគ្នាដើម្បីបង្កើតរបាយការណ៍វិក្កយបត្រពេញលេញ",
          "ស្វែងរកទិន្នន័យដែលគ្មានការផ្គូផ្គង (Anti-Join) ដោយប្រើ LEFT JOIN ... WHERE IS NULL",
          "បែងចែកភាពខុសគ្នារវាង UNION និង UNION ALL"
        ],
        sections: [
          {
            id: "visual-joins",
            heading: "១. ដ្យាក្រាមប្រៀបធៀបប្រភេទ JOIN សំខាន់ៗ",
            blocks: [
              {
                type: "diagram",
                caption: "ដ្យាក្រាមបង្ហាញតំបន់ទិន្នន័យដែលត្រឡប់មកវិញសម្រាប់ JOIN ទាំង ៤ ប្រភេទ",
                svg: `<svg viewBox="0 0 760 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ដ្យាក្រាម SQL JOINS">
                  <g font-family="sans-serif" text-anchor="middle">
                    <!-- INNER JOIN -->
                    <g transform="translate(95, 72)">
                      <circle cx="-26" cy="0" r="42" fill="var(--bg-subtle)" stroke="var(--border-strong)" stroke-width="1.8"/>
                      <circle cx="26" cy="0" r="42" fill="var(--bg-subtle)" stroke="var(--border-strong)" stroke-width="1.8"/>
                      <path d="M 0 -33 A 42 42 0 0 1 0 33 A 42 42 0 0 1 0 -33 Z" fill="var(--accent)" opacity="0.82"/>
                      <text x="-38" y="4" font-size="13" font-weight="700" fill="var(--text-primary)">A</text>
                      <text x="38" y="4" font-size="13" font-weight="700" fill="var(--text-primary)">B</text>
                      <text x="0" y="68" font-size="13.5" font-weight="700" fill="var(--text-primary)">INNER JOIN</text>
                      <text x="0" y="92" font-size="13" fill="var(--text-secondary)">យកតែជួរដែលត្រូវគ្នា</text>
                    </g>

                    <!-- LEFT JOIN -->
                    <g transform="translate(285, 72)">
                      <circle cx="-26" cy="0" r="42" fill="var(--teal)" opacity="0.72" stroke="var(--teal)" stroke-width="1.8"/>
                      <circle cx="26" cy="0" r="42" fill="var(--bg-subtle)" fill-opacity="0.55" stroke="var(--border-strong)" stroke-width="1.8"/>
                      <text x="-38" y="4" font-size="13" font-weight="700" fill="#fff">A</text>
                      <text x="38" y="4" font-size="13" font-weight="700" fill="var(--text-primary)">B</text>
                      <text x="0" y="68" font-size="13.5" font-weight="700" fill="var(--text-primary)">LEFT JOIN</text>
                      <text x="0" y="92" font-size="13" fill="var(--text-secondary)">យក A ទាំងអស់ + B ត្រូវគ្នា</text>
                    </g>

                    <!-- RIGHT JOIN -->
                    <g transform="translate(475, 72)">
                      <circle cx="-26" cy="0" r="42" fill="var(--bg-subtle)" stroke="var(--border-strong)" stroke-width="1.8"/>
                      <circle cx="26" cy="0" r="42" fill="var(--amber)" opacity="0.72" stroke="var(--amber)" stroke-width="1.8"/>
                      <text x="-38" y="4" font-size="13" font-weight="700" fill="var(--text-primary)">A</text>
                      <text x="38" y="4" font-size="13" font-weight="700" fill="#fff">B</text>
                      <text x="0" y="68" font-size="13.5" font-weight="700" fill="var(--text-primary)">RIGHT JOIN</text>
                      <text x="0" y="92" font-size="13" fill="var(--text-secondary)">យក B ទាំងអស់ + A ត្រូវគ្នា</text>
                    </g>

                    <!-- FULL OUTER JOIN -->
                    <g transform="translate(665, 72)">
                      <circle cx="-26" cy="0" r="42" fill="var(--accent)" opacity="0.65" stroke="var(--accent)" stroke-width="1.8"/>
                      <circle cx="26" cy="0" r="42" fill="var(--teal)" opacity="0.65" stroke="var(--teal)" stroke-width="1.8"/>
                      <text x="-38" y="4" font-size="13" font-weight="700" fill="#fff">A</text>
                      <text x="38" y="4" font-size="13" font-weight="700" fill="#fff">B</text>
                      <text x="0" y="68" font-size="13.5" font-weight="700" fill="var(--text-primary)">FULL OUTER JOIN</text>
                      <text x="0" y="92" font-size="13" fill="var(--text-secondary)">យកទាំង A និង B ទាំងអស់</text>
                    </g>
                  </g>
                </svg>`
              }
            ]
          },
          {
            id: "join-examples",
            heading: "២. ឧទាហរណ៍ INNER JOIN, LEFT JOIN និង Multi-Table JOIN",
            blocks: [
              {
                type: "code",
                caption: "ការភ្ជាប់តារាងដើម្បីបង្កើតរបាយការណ៍លក់ និងរកអតិថិជនដែលមិនទាន់ធ្លាប់ទិញ",
                lang: "T-SQL",
                code: `USE ShopKH;
GO

-- ១. INNER JOIN ច្រើនតារាង៖ បង្ហាញលម្អិតវិក្កយបត្រ ឈ្មោះអតិថិជន និងទំនិញ
SELECT
    o.OrderID,
    CAST(o.OrderDate AS DATE) AS OrderDate,
    c.FullName                AS CustomerName,
    p.ProductName,
    cat.CategoryName,
    oi.Quantity,
    oi.UnitPrice,
    oi.Quantity * oi.UnitPrice AS LineTotal
FROM dbo.Orders AS o
INNER JOIN dbo.Customers  AS c   ON o.CustomerID  = c.CustomerID
INNER JOIN dbo.OrderItems AS oi  ON o.OrderID     = oi.OrderID
INNER JOIN dbo.Products   AS p   ON oi.ProductID  = p.ProductID
INNER JOIN dbo.Categories AS cat ON p.CategoryID  = cat.CategoryID
ORDER BY o.OrderID, oi.OrderItemID;

-- ២. LEFT JOIN៖ បង្ហាញអតិថិជនទាំងអស់ ទោះបីមិនទាន់ធ្លាប់ទិញក៏ដោយ
SELECT
    c.CustomerID,
    c.FullName,
    c.City,
    o.OrderID,
    o.TotalAmount
FROM dbo.Customers AS c
LEFT JOIN dbo.Orders AS o ON c.CustomerID = o.CustomerID;

-- ៣. LEFT ANTI-JOIN៖ ស្វែងរកអតិថិជនដែល «មិនទាន់ធ្លាប់បញ្ជាទិញសោះ»
SELECT c.CustomerID, c.FullName, c.Phone
FROM dbo.Customers AS c
LEFT JOIN dbo.Orders AS o ON c.CustomerID = o.CustomerID
WHERE o.OrderID IS NULL;`
              },
              {
                type: "callout",
                variant: "tip",
                title: "ប្រយ័ត្នទីតាំងលក្ខខណ្ឌក្នុង LEFT JOIN!",
                html: "<p>បើអ្នកដាក់លក្ខខណ្ឌតារាងខាងស្តាំ (ឧ. <code>WHERE o.Status = N'បានបង់ប្រាក់'</code>) នៅក្នុង <code>WHERE</code> វានឹងបំប្លែង <code>LEFT JOIN</code> ទៅជា <code>INNER JOIN</code> ដោយអចេតនា (ព្រោះជួរ <code>NULL</code> ត្រូវបានកាត់ចោល)។ ដើម្បីរក្សាជួរខាងឆ្វេងទាំងអស់ ត្រូវដាក់លក្ខខណ្ឌនោះក្នុង <code>ON ... AND o.Status = N'បានបង់ប្រាក់'</code>។</p>"
              }
            ]
          },
          {
            id: "self-cross-set-operators",
            heading: "៣. SELF JOIN, CROSS JOIN និង Set Operators (UNION / INTERSECT / EXCEPT)",
            blocks: [
              {
                type: "code",
                caption: "ឧទាហរណ៍ SELF JOIN (បុគ្គលិក និងប្រធាន) និង UNION vs UNION ALL",
                lang: "T-SQL",
                code: `-- ១. SELF JOIN៖ ភ្ជាប់តារាងជាមួយខ្លួនឯង (ឧ. បុគ្គលិក និង Manager)
DECLARE @Staff TABLE (EmpID INT, EmpName NVARCHAR(80), ManagerID INT NULL);
INSERT INTO @Staff VALUES
    (1, N'លោក សុខា (នាយក)', NULL),
    (2, N'កញ្ញា ដាវី (ប្រធានលក់)', 1),
    (3, N'លោក រតនា (បុគ្គលិកលក់)', 2);

SELECT
    e.EmpName AS Employee,
    ISNULL(m.EmpName, N'គ្មាន (ថ្នាក់ដឹកនាំកំពូល)') AS Manager
FROM @Staff AS e
LEFT JOIN @Staff AS m ON e.ManagerID = m.EmpID;

-- ២. Set Operators៖ UNION (កាត់ជួរស្ទួន) vs UNION ALL (រក្សាទាំងអស់ លឿនជាង!)
SELECT City AS LocationName, N'អតិថិជន' AS SourceType FROM dbo.Customers
UNION ALL
SELECT N'ភ្នំពេញ', N'សាខាហាង';

-- EXCEPT៖ រកទំនិញដែលមិនធ្លាប់ត្រូវបានលក់ចេញសោះ
SELECT ProductID FROM dbo.Products
EXCEPT
SELECT ProductID FROM dbo.OrderItems;`
              }
            ]
          }
        ],
        quiz: [
          {
            question: "តើ UNION និង UNION ALL ខុសគ្នាដូចម្តេច?",
            options: [
              "UNION រក្សាទិន្នន័យស្ទួន ចំណែក UNION ALL កាត់ចោលទិន្នន័យស្ទួន",
              "UNION កាត់ចោលជួរស្ទួន (យឺតជាង) ចំណែក UNION ALL រក្សាគ្រប់ជួរទាំងអស់ (លឿនជាង)",
              "UNION ភ្ជាប់ Column ចំណែក UNION ALL ភ្ជាប់ Row",
              "គ្មានភាពខុសគ្នាទេ"
            ],
            answerIndex: 1,
            explanation: "UNION ធ្វើការ Distinct Sort ដើម្បីលុបជួរដេកស្ទួន ដែលប្រើ CPU/Memory បន្ថែម។ បើអ្នកដឹងថាគ្មានទិន្នន័យស្ទួន ឬចង់រក្សាទាំងអស់ សូមប្រើ UNION ALL ជានិច្ចដើម្បីល្បឿនលឿនជាង។"
          }
        ]
      },
      {
        id: "10-aggregates-groupby-functions",
        number: 10,
        shortTitle: "GROUP BY, HAVING & Built-in Functions",
        title: "មេរៀនទី ១០៖ អនុគមន៍សង្ខេប ការចងក្រុម (GROUP BY / HAVING) និង Scalar Functions",
        level: "កម្រិតមធ្យម",
        duration: "២៥ នាទី",
        summary: "បង្កើតរបាយការណ៍សង្ខេបអាជីវកម្មដោយ COUNT, SUM, AVG, STRING_AGG, GROUP BY, HAVING, ROLLUP, CASE WHEN និងអនុគមន៍ String/Date/Null។",
        objectives: [
          "ប្រើ Aggregate Functions (COUNT, SUM, AVG, MIN, MAX, STRING_AGG) បានត្រឹមត្រូវ",
          "បែងចែកភាពខុសគ្នាច្បាស់លាស់រវាង WHERE និង HAVING",
          "បង្កើតរបាយការណ៍សរុបរង (Subtotal/Grand Total) ដោយ ROLLUP",
          "ប្រើ CASE WHEN, ISNULL/COALESCE, DATEDIFF, DATEADD និង TRY_CAST"
        ],
        sections: [
          {
            id: "groupby-having",
            heading: "១. Aggregate Functions, GROUP BY និង HAVING",
            blocks: [
              {
                type: "p",
                html: "<strong>ភាពខុសគ្នារវាង <code>WHERE</code> និង <code>HAVING</code>៖</strong> <code>WHERE</code> ច្រោះជួរដេកនីមួយៗ<em>មុនពេល</em>ចងក្រុម <code>GROUP BY</code> (មិនអាចដាក់ <code>SUM()</code> ឬ <code>COUNT()</code> ក្នុង <code>WHERE</code> បានទេ)។ ចំណែក <code>HAVING</code> ច្រោះក្រុម<em>បន្ទាប់ពី</em>ចងក្រុម និងគណនា Aggregate រួច។"
              },
              {
                type: "code",
                caption: "របាយការណ៍ចំណូលតាមប្រភេទទំនិញ ការប្រើ HAVING, STRING_AGG និង ROLLUP",
                lang: "T-SQL",
                code: `USE ShopKH;
GO

-- ១. សរុបចំនួនលក់ និងចំណូលតាមប្រភេទទំនិញ (បង្ហាញតែប្រភេទលក់បានលើស $500)
SELECT
    cat.CategoryName,
    COUNT(DISTINCT oi.OrderID)         AS OrderCount,
    SUM(oi.Quantity)                   AS TotalUnitsSold,
    SUM(oi.Quantity * oi.UnitPrice)    AS TotalRevenue,
    AVG(oi.UnitPrice)                  AS AvgSellingPrice,
    STRING_AGG(p.ProductName, N', ')   AS SoldProducts
FROM dbo.Categories AS cat
INNER JOIN dbo.Products   AS p  ON cat.CategoryID = p.CategoryID
INNER JOIN dbo.OrderItems AS oi ON p.ProductID    = oi.ProductID
INNER JOIN dbo.Orders     AS o  ON oi.OrderID     = o.OrderID
WHERE o.Status <> N'បានលុបចោល'         -- ច្រោះជួរមុន GROUP BY
GROUP BY cat.CategoryName
HAVING SUM(oi.Quantity * oi.UnitPrice) > 500  -- ច្រោះក្រុមក្រោយ GROUP BY
ORDER BY TotalRevenue DESC;

-- ២. ប្រើ ROLLUP ដើម្បីបន្ថែមជួរសរុបរួម (Grand Total) ដោយស្វ័យប្រវត្តិ
SELECT
    ISNULL(c.City, N'សរុបរួមទាំងអស់') AS City,
    COUNT(o.OrderID)                  AS TotalOrders,
    SUM(o.TotalAmount)                AS TotalSales
FROM dbo.Customers AS c
INNER JOIN dbo.Orders AS o ON c.CustomerID = o.CustomerID
GROUP BY ROLLUP (c.City);`
              }
            ]
          },
          {
            id: "case-and-scalar-functions",
            heading: "២. CASE WHEN និង Built-in Functions សំខាន់ៗ (String, Date, Null, Convert)",
            blocks: [
              {
                type: "code",
                caption: "ឧទាហរណ៍ CASE WHEN, Date Functions, String Functions និង TRY_CAST",
                lang: "T-SQL",
                code: `-- ១. ចាត់ថ្នាក់កម្រិតតម្លៃទំនិញដោយ CASE WHEN
SELECT
    ProductName,
    UnitPrice,
    CASE
        WHEN UnitPrice >= 1000 THEN N'លំដាប់ខ្ពស់ (Premium)'
        WHEN UnitPrice >= 300  THEN N'លំដាប់មធ្យម (Mid-Range)'
        ELSE N'តម្លៃសមរម្យ (Budget)'
    END AS PriceTier
FROM dbo.Products;

-- ២. អនុគមន៍កាលបរិច្ឆេទ (Date & Time)
SELECT
    GETDATE()                                   AS ServerNow,
    DATEADD(DAY, 30, GETDATE())                 AS DueIn30Days,
    DATEDIFF(DAY, '2026-01-01', GETDATE())      AS DaysSinceNewYear,
    EOMONTH(GETDATE())                          AS EndOfCurrentMonth,
    FORMAT(GETDATE(), 'dd/MM/yyyy HH:mm')       AS FormattedDate;

-- ៣. គ្រប់គ្រង NULL និងការបំប្លែងទិន្នន័យដោយសុវត្ថិភាព (TRY_CAST)
SELECT
    COALESCE(NULL, NULL, N'តម្លៃជំនួស')          AS FirstNonNull,
    100.0 / NULLIF(0, 0)                        AS SafeDivideByZero, -- ត្រឡប់ NULL ជំនួស Error
    TRY_CAST('1234.50' AS DECIMAL(10,2))        AS ValidNumber,
    TRY_CAST('ABC' AS INT)                      AS InvalidReturnsNull;`
              },
              {
                type: "callout",
                variant: "tip",
                title: "គន្លឹះការពារ Divide by Zero Error",
                html: "<p>ពេលគណនាភាគរយ ឬមធ្យមភាគ ប្រសិនបើភាគបែងអាចស្មើ <code>0</code> សូមប្រើ <code>NULLIF(Denominator, 0)</code> ដើម្បីឱ្យលទ្ធផលចេញ <code>NULL</code> ជំនួសឱ្យការ Crash Query ដោយ Error <code>Divide by zero error encountered</code>។</p>"
              }
            ]
          }
        ],
        quiz: [
          {
            question: "តើ COUNT(*) និង COUNT(ColumnName) ខុសគ្នាដូចម្តេច?",
            options: [
              "COUNT(*) រាប់គ្រប់ជួរទាំងអស់រួមទាំង NULL ចំណែក COUNT(ColumnName) មិនរាប់ជួរដែលមានតម្លៃ NULL ទេ",
              "COUNT(*) យឺតជាងជានិច្ច",
              "COUNT(ColumnName) រាប់តែតម្លៃមិនស្ទួន",
              "ដូចគ្នាទាំងស្រុង"
            ],
            answerIndex: 0,
            explanation: "COUNT(*) រាប់ចំនួនជួរដេកសរុបទាំងអស់ក្នុងតារាង/ក្រុម ខណៈ COUNT(ColumnName) រាប់តែជួរណាដែល Column នោះ IS NOT NULL ប៉ុណ្ណោះ។"
          }
        ]
      },
      {
        id: "11-subqueries-cte-pivot",
        number: 11,
        shortTitle: "Subqueries, CTEs (Recursive) & PIVOT",
        title: "មេរៀនទី ១១៖ Subqueries, CTEs (Recursive CTE) និង PIVOT",
        level: "កម្រិតខ្ពស់",
        duration: "២៥ នាទី",
        summary: "សរសេរ Query កម្រិតខ្ពស់ដោយប្រើ Subquery (Scalar/Correlated), EXISTS vs IN, Common Table Expressions (CTE & Recursive CTE) និង PIVOT សម្រាប់របាយការណ៍ឆ្លាស់ជួរ។",
        objectives: [
          "សរសេរ Scalar Subquery, Correlated Subquery និងជ្រើសរើស EXISTS ជំនួស IN ពេលសមស្រប",
          "សរសេរកូដស្អាតងាយអានដោយ CTE និងដោះស្រាយទិន្នន័យមានថ្នាក់ (Tree/Org Chart/Date Series) ដោយ Recursive CTE",
          "បំប្លែងជួរដេកជាជួរឈររបាយការណ៍ប្រចាំខែដោយ PIVOT និងបំប្លែងត្រឡប់ដោយ UNPIVOT"
        ],
        sections: [
          {
            id: "subqueries-and-cte",
            heading: "១. Subqueries, EXISTS និង Common Table Expressions (CTE)",
            blocks: [
              {
                type: "p",
                html: "<strong>CTE (Common Table Expression)</strong> ដែលផ្តើមដោយ <code>WITH ... AS (...)</code> ជួយបំបែក Query ស្មុគស្មាញឱ្យទៅជាជំហានងាយអាន ងាយថែទាំ និងគាំទ្រការហៅខ្លួនឯង (Recursive CTE)។"
              },
              {
                type: "code",
                caption: "Subquery, EXISTS, CTE និង Recursive CTE (បង្កើតបញ្ជីកាលបរិច្ឆេទ)",
                lang: "T-SQL",
                code: `USE ShopKH;
GO

-- ១. Scalar Subquery៖ រកទំនិញដែលថ្លៃជាងតម្លៃមធ្យមក្នុងហាង
SELECT ProductName, UnitPrice
FROM dbo.Products
WHERE UnitPrice > (SELECT AVG(UnitPrice) FROM dbo.Products);

-- ២. EXISTS៖ រកអតិថិជនដែលធ្លាប់ទិញទំនិញ (មានសុវត្ថិភាពជាមួយ NULL និងលឿនជាង IN)
SELECT c.CustomerID, c.FullName
FROM dbo.Customers AS c
WHERE EXISTS (
    SELECT 1
    FROM dbo.Orders AS o
    WHERE o.CustomerID = c.CustomerID
);

-- ៣. CTE៖ សរុបការចំណាយរបស់អតិថិជននីមួយៗ រួចចាត់ថ្នាក់កម្រិតសមាជិក
WITH CustomerSpending AS (
    SELECT
        c.CustomerID,
        c.FullName,
        ISNULL(SUM(o.TotalAmount), 0) AS TotalSpent
    FROM dbo.Customers AS c
    LEFT JOIN dbo.Orders AS o ON c.CustomerID = o.CustomerID
    GROUP BY c.CustomerID, c.FullName
)
SELECT
    CustomerID,
    FullName,
    TotalSpent,
    CASE
        WHEN TotalSpent >= 2000 THEN N'សមាជិកមាស (Gold)'
        WHEN TotalSpent >= 500  THEN N'សមាជិកប្រាក់ (Silver)'
        ELSE N'សមាជិកធម្មតា'
    END AS MemberTier
FROM CustomerSpending
ORDER BY TotalSpent DESC;

-- ៤. Recursive CTE៖ បង្កើតបញ្ជីថ្ងៃទី ១ ដល់ថ្ងៃទី ៧ នៃខែមករា
WITH DateSeries AS (
    SELECT CAST('2026-01-01' AS DATE) AS CalendarDate
    UNION ALL
    SELECT DATEADD(DAY, 1, CalendarDate)
    FROM DateSeries
    WHERE CalendarDate < '2026-01-07'
)
SELECT CalendarDate, DATENAME(WEEKDAY, CalendarDate) AS DayName
FROM DateSeries
OPTION (MAXRECURSION 100);`
              }
            ]
          },
          {
            id: "pivot-reporting",
            heading: "២. ការបង្កើតតារាងរបាយការណ៍ឆ្លាស់ជួរដោយ PIVOT",
            blocks: [
              {
                type: "code",
                caption: "បំប្លែងចំណូលតាមខែ ឱ្យទៅជាជួរឈររបាយការណ៍",
                lang: "T-SQL",
                code: `SELECT City, ISNULL([1], 0) AS JanSales, ISNULL([2], 0) AS FebSales
FROM (
    SELECT
        c.City,
        MONTH(o.OrderDate) AS OrderMonth,
        o.TotalAmount
    FROM dbo.Orders AS o
    INNER JOIN dbo.Customers AS c ON o.CustomerID = c.CustomerID
) AS SourceData
PIVOT (
    SUM(TotalAmount)
    FOR OrderMonth IN ([1], [2])
) AS PivotResult;`
              }
            ]
          }
        ],
        quiz: [
          {
            question: "ហេតុអ្វីបានជា NOT EXISTS មានសុវត្ថិភាពជាង NOT IN ពេលប្រើជាមួយ Subquery?",
            options: [
              "ព្រោះ NOT IN មិនអាចប្រើជាមួយតួលេខបានទេ",
              "ព្រោះបើ Subquery ក្នុង NOT IN មានតម្លៃ NULL សូម្បីតែ ១ ជួរ វានឹងត្រឡប់លទ្ធផលទទេ (0 rows) ទាំងស្រុង",
              "ព្រោះ NOT EXISTS តម្រៀបទិន្នន័យដោយស្វ័យប្រវត្តិ",
              "គ្មានភាពខុសគ្នាទេ"
            ],
            answerIndex: 1,
            explanation: "ដោយសារ Three-Valued Logic ប្រសិនបើលទ្ធផលក្នុង NOT IN (...) មានតម្លៃ NULL នោះលក្ខខណ្ឌក្លាយជា UNKNOWN ហើយមិនត្រឡប់ជួរណាមួយឡើយ។ NOT EXISTS មិនរងផលប៉ះពាល់ពី NULL ទេ។"
          }
        ]
      },
      {
        id: "12-window-functions-mastery",
        number: 12,
        shortTitle: "Window Functions ពេញលេញ និងលម្អិត",
        title: "មេរៀនទី ១២៖ Window Functions ពេញលេញ និងលម្អិត (Ranking, Analytic, Frame Clauses & BI)",
        level: "កម្រិតខ្ពស់",
        duration: "៣៥ នាទី",
        summary: "ស្ទាត់ជំនាញ Window Functions ទាំងអស់ក្នុង MS SQL Server៖ OVER(), PARTITION BY, Ranking (ROW_NUMBER, RANK, DENSE_RANK, NTILE), Value/Offset (LAG, LEAD, FIRST_VALUE, LAST_VALUE), Frame Clauses (ROWS vs RANGE), Deduplication, Moving Average និង SQL Server 2022 Named WINDOW Clause។",
        objectives: [
          "យល់ច្បាស់ពីភាពខុសគ្នារវាង GROUP BY និង Window Functions (OVER, PARTITION BY, ORDER BY)",
          "ប្រើប្រាស់ Ranking Functions ទាំង ៤ (ROW_NUMBER, RANK, DENSE_RANK, NTILE) សម្រាប់ Top-N per Group និងលុបទិន្នន័យស្ទួន (Deduplication)",
          "វិភាគទិន្នន័យប្រៀបធៀបតាមពេលវេលាដោយ LAG, LEAD, FIRST_VALUE, LAST_VALUE, PERCENT_RANK និង CUME_DIST",
          "យល់ពី Window Frame Clauses (ROWS BETWEEN vs RANGE BETWEEN) ដើម្បីគណនា Running Total និង Moving Average ឱ្យត្រឹមត្រូវ ១០០%",
          "ប្រើប្រាស់ Named WINDOW Clause ថ្មីក្នុង SQL Server 2022 និងដឹងពី POC Index សម្រាប់បង្កើនល្បឿន Window Functions"
        ],
        sections: [
          {
            id: "window-anatomy",
            heading: "១. គំនិតស្នូល និងរចនាសម្ព័ន្ធនៃ Window Functions",
            blocks: [
              {
                type: "p",
                html: "<strong>Window Functions (ឬ Analytic Functions)</strong> អនុញ្ញាតឱ្យអ្នកគណនាតម្លៃលើក្រុមជួរដេកពាក់ព័ន្ធគ្នា (ហៅថា <em>Window</em>) <strong>ដោយមិនបង្រួមជួរដេកចូលគ្នាដូច <code>GROUP BY</code> ឡើយ</strong>។ ជួរដេកដើមទាំងអស់នៅតែរក្សាទុកដដែល ហើយគ្រាន់តែបន្ថែម Column គណនាថ្មីនៅក្បែរនោះ។"
              },
              {
                type: "diagram",
                caption: "ដ្យាក្រាមប្រៀបធៀប GROUP BY (បង្រួមជួរដេក) ធៀបនឹង Window Function (រក្សាជួរដេក + គណនាតាម Partition/Frame)",
                svg: `<svg viewBox="0 0 760 225" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ប្រៀបធៀប GROUP BY និង Window Functions">
                  <g fill="none" stroke="currentColor" stroke-width="1.5" style="color: var(--text-secondary)">
                    <!-- Left: GROUP BY -->
                    <rect x="16" y="18" width="330" height="190" rx="10" fill="var(--bg-surface)" stroke="var(--border-strong)"/>
                    <text x="181" y="44" text-anchor="middle" fill="var(--text-primary)" font-weight="700" font-size="14" stroke="none">GROUP BY (បង្រួមជួរដេក)</text>
                    <rect x="34" y="60" width="128" height="28" rx="5" fill="var(--teal-soft)" stroke="var(--teal)"/>
                    <text x="98" y="79" text-anchor="middle" fill="var(--text-primary)" font-size="12" stroke="none">ភ្នំពេញ • $1315</text>
                    <rect x="34" y="94" width="128" height="28" rx="5" fill="var(--teal-soft)" stroke="var(--teal)"/>
                    <text x="98" y="113" text-anchor="middle" fill="var(--text-primary)" font-size="12" stroke="none">ភ្នំពេញ • $920</text>
                    <rect x="34" y="134" width="128" height="28" rx="5" fill="var(--amber-soft)" stroke="var(--amber)"/>
                    <text x="98" y="153" text-anchor="middle" fill="var(--text-primary)" font-size="12" stroke="none">សៀមរាប • $875</text>

                    <text x="186" y="114" text-anchor="middle" fill="var(--text-muted)" font-size="18" font-weight="700" stroke="none">→</text>

                    <rect x="208" y="74" width="122" height="32" rx="5" fill="var(--teal)" stroke="none"/>
                    <text x="269" y="95" text-anchor="middle" fill="#fff" font-size="12" font-weight="700" stroke="none">ភ្នំពេញ: $2235</text>
                    <rect x="208" y="132" width="122" height="32" rx="5" fill="var(--amber)" stroke="none"/>
                    <text x="269" y="153" text-anchor="middle" fill="#fff" font-size="12" font-weight="700" stroke="none">សៀមរាប: $875</text>
                    <text x="181" y="192" text-anchor="middle" fill="var(--text-muted)" font-size="11.5" stroke="none">3 ជួរ → សល់ត្រឹម 2 ជួរ (បាត់លម្អិតវិក្កយបត្រ)</text>

                    <!-- Right: Window Function -->
                    <rect x="372" y="18" width="372" height="190" rx="10" fill="var(--bg-surface)" stroke="var(--accent)"/>
                    <text x="558" y="44" text-anchor="middle" fill="var(--accent)" font-weight="700" font-size="14" stroke="none">Window Function: OVER (PARTITION BY City)</text>

                    <rect x="390" y="60" width="336" height="28" rx="5" fill="var(--teal-soft)" stroke="var(--teal)"/>
                    <text x="558" y="79" text-anchor="middle" fill="var(--text-primary)" font-size="12" stroke="none">Order #1 | ភ្នំពេញ | $1315  →  CityTotal: $2235</text>

                    <rect x="390" y="94" width="336" height="28" rx="5" fill="var(--teal-soft)" stroke="var(--teal)"/>
                    <text x="558" y="113" text-anchor="middle" fill="var(--text-primary)" font-size="12" stroke="none">Order #3 | ភ្នំពេញ | $920   →  CityTotal: $2235</text>

                    <rect x="390" y="134" width="336" height="28" rx="5" fill="var(--amber-soft)" stroke="var(--amber)"/>
                    <text x="558" y="153" text-anchor="middle" fill="var(--text-primary)" font-size="12" stroke="none">Order #2 | សៀមរាប | $875  →  CityTotal: $875</text>

                    <text x="558" y="192" text-anchor="middle" fill="var(--accent)" font-size="11.5" font-weight="600" stroke="none">3 ជួរ → រក្សាទុក 3 ជួរដដែល + បន្ថែមតម្លៃសរុបតាម Partition!</text>
                  </g>
                </svg>`
              },
              {
                type: "p",
                html: "រចនាសម្ព័ន្ធទូទៅនៃ Window Function មាន ៣ ផ្នែកសំខាន់ៗនៅក្នុង <code>OVER (...)</code>៖"
              },
              {
                type: "code",
                caption: "រចនាសម្ព័ន្ធពេញលេញនៃ Window Function ក្នុង T-SQL",
                lang: "T-SQL",
                code: `<WindowFunction>() OVER (
    [PARTITION BY col1, col2]          -- ១. បំបែកទិន្នន័យជាក្រុមៗ (ស្រេចចិត្ត; បើមិនដាក់ = តារាងទាំងមូល)
    [ORDER BY col3 ASC|DESC]           -- ២. តម្រៀបជួរក្នុងក្រុមនីមួយៗ (ចាំបាច់សម្រាប់ Ranking/LAG/Running Total)
    [ROWS | RANGE BETWEEN ... AND ...] -- ៣. កំណត់ស៊ុមជួរ (Window Frame) សម្រាប់គណនា Aggregate/Value
)`
              },
              {
                type: "callout",
                variant: "important",
                title: "ច្បាប់សំខាន់៖ ហាមដាក់ Window Function ផ្ទាល់ក្នុង WHERE ឬ HAVING!",
                html: "<p>Window Functions ដំណើរការនៅជំហាន <code>SELECT</code> (ក្រោយ <code>WHERE</code>, <code>GROUP BY</code>, <code>HAVING</code>)។ ដូច្នេះប្រសិនបើអ្នកចង់ច្រោះលទ្ធផល ឧ. <code>WHERE RowNum = 1</code> ត្រូវរុំវានៅក្នុង <strong>CTE</strong> ឬ Subquery ជាមុនសិន។</p>"
              }
            ]
          },
          {
            id: "ranking-functions",
            heading: "២. Ranking Functions ទាំង ៤ (ROW_NUMBER, RANK, DENSE_RANK, NTILE)",
            blocks: [
              {
                type: "table",
                caption: "ប្រៀបធៀបលទ្ធផល Ranking Functions លើពិន្ទុ 100, 90, 90, 80",
                headers: ["Function", "លទ្ធផលលើ (100, 90, 90, 80)", "ការប្រើប្រាស់ញឹកញាប់"],
                rows: [
                  ["<code>ROW_NUMBER()</code>", "<code>1, 2, 3, 4</code> (លេខរៀងតែមួយគត់ មិនស្ទួន)", "លុបទិន្នន័យស្ទួន (Deduplication), Pagination, យកជួរចុងក្រោយបំផុត ១ ជួរ"],
                  ["<code>RANK()</code>", "<code>1, 2, 2, 4</code> (តម្លៃស្មើបានលេខដូចគ្នា តែលោតលេខបន្ទាប់)", "ចំណាត់ថ្នាក់ប្រកួតកីឡា ឬពិន្ទុប្រឡង"],
                  ["<code>DENSE_RANK()</code>", "<code>1, 2, 2, 3</code> (តម្លៃស្មើបានលេខដូចគ្នា មិនលោតលេខ)", "រក Top-3 តម្លៃខ្ពស់បំផុត (រួមទាំងទំនិញមានតម្លៃស្មើគ្នា)"],
                  ["<code>NTILE(n)</code>", "បែងចែកទិន្នន័យជា <code>n</code> ក្រុមស្មើៗគ្នា (ឧ. 4 Quartiles)", "ចែកអតិថិជនជា 4 កម្រិត (Top 25%, 50%, 75%, 100%)"]
                ]
              },
              {
                type: "code",
                caption: "ឧទាហរណ៍ ៣ ជាក់ស្តែង៖ Top-2 ក្នុងមួយប្រភេទ, NTILE ចែកកម្រិត និងលុបទិន្នន័យស្ទួន (Deduplication)",
                lang: "T-SQL",
                code: `USE ShopKH;
GO

-- ១. Top-2 ទំនិញថ្លៃបំផុតក្នុងប្រភេទនីមួយៗ + បែងចែកជា 2 ក្រុមតម្លៃ (NTILE)
WITH RankedProducts AS (
    SELECT
        cat.CategoryName,
        p.ProductName,
        p.UnitPrice,
        ROW_NUMBER() OVER (PARTITION BY cat.CategoryName ORDER BY p.UnitPrice DESC) AS RowNum,
        RANK()       OVER (PARTITION BY cat.CategoryName ORDER BY p.UnitPrice DESC) AS RankNum,
        DENSE_RANK() OVER (PARTITION BY cat.CategoryName ORDER BY p.UnitPrice DESC) AS DenseRankNum,
        NTILE(2)     OVER (ORDER BY p.UnitPrice DESC)                               AS PriceHalf
    FROM dbo.Products AS p
    INNER JOIN dbo.Categories AS cat ON p.CategoryID = cat.CategoryID
)
SELECT CategoryName, ProductName, UnitPrice, RowNum, DenseRankNum, PriceHalf
FROM RankedProducts
WHERE RowNum <= 2;

-- ២. លុបទិន្នន័យស្ទួន (Deduplication Pattern — ពេញនិយមបំផុតក្នុងការងារពិត!)
-- ឧ. រក្សាទុកតែជួរចុងក្រោយបំផុតសម្រាប់លេខទូរស័ព្ទនីមួយៗ ហើយលុបជួរស្ទួនចាស់ៗ
DECLARE @RawLeads TABLE (LeadID INT, Phone VARCHAR(20), FullName NVARCHAR(80), CreatedAt DATETIME2);
INSERT INTO @RawLeads VALUES
    (1, '012-111-222', N'សុខ ដារ៉ា', '2026-01-01 09:00'),
    (2, '012-111-222', N'សុខ ដារ៉ា (Updated)', '2026-01-05 15:00'),
    (3, '015-333-444', N'ចាន់ ធីតា', '2026-01-03 10:00');

WITH Dupes AS (
    SELECT *,
           ROW_NUMBER() OVER (PARTITION BY Phone ORDER BY CreatedAt DESC, LeadID DESC) AS rn
    FROM @RawLeads
)
DELETE FROM Dupes WHERE rn > 1;

SELECT * FROM @RawLeads;`
              }
            ]
          },
          {
            id: "analytic-value-functions",
            heading: "៣. Value & Distribution Functions (LAG, LEAD, FIRST_VALUE, LAST_VALUE, PERCENT_RANK)",
            blocks: [
              {
                type: "p",
                html: "អនុគមន៍ក្រុមនេះអនុញ្ញាតឱ្យអ្នកទាញតម្លៃពីជួរមុន ជួរបន្ទាប់ ជួរដំបូង ឬជួរចុងក្រោយនៃ Partition ដោយ<strong>មិនបាច់ធ្វើ Self-Join</strong> ដែលយឺត និងស្មុគស្មាញឡើយ។"
              },
              {
                type: "code",
                caption: "ប្រៀបធៀបការលក់ជាមួយលើកមុន (LAG/LEAD) និងតម្លៃដំបូង/ចុងក្រោយ (FIRST_VALUE/LAST_VALUE)",
                lang: "T-SQL",
                code: `-- វិភាគប្រវត្តិការបញ្ជាទិញរបស់អតិថិជនម្នាក់ៗ
SELECT
    c.FullName,
    o.OrderID,
    CAST(o.OrderDate AS DATE) AS OrderDate,
    o.TotalAmount,
    -- ទាញតម្លៃការបញ្ជាទិញលើកមុន និងលើកក្រោយរបស់អតិថិជនដដែល
    LAG(o.TotalAmount, 1, 0)  OVER (PARTITION BY o.CustomerID ORDER BY o.OrderDate, o.OrderID) AS PrevOrderAmt,
    LEAD(o.TotalAmount, 1, 0) OVER (PARTITION BY o.CustomerID ORDER BY o.OrderDate, o.OrderID) AS NextOrderAmt,
    -- រាប់ចំនួនថ្ងៃចន្លោះពីការទិញលើកមុន
    DATEDIFF(DAY,
        LAG(o.OrderDate) OVER (PARTITION BY o.CustomerID ORDER BY o.OrderDate, o.OrderID),
        o.OrderDate
    ) AS DaysSinceLastOrder,
    -- តម្លៃការទិញដំបូងបំផុត និងចុងក្រោយបំផុត (សម្គាល់ Frame សម្រាប់ LAST_VALUE!)
    FIRST_VALUE(o.TotalAmount) OVER (
        PARTITION BY o.CustomerID ORDER BY o.OrderDate, o.OrderID
    ) AS FirstOrderAmt,
    LAST_VALUE(o.TotalAmount) OVER (
        PARTITION BY o.CustomerID ORDER BY o.OrderDate, o.OrderID
        ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING
    ) AS LatestOrderAmt
FROM dbo.Orders AS o
INNER JOIN dbo.Customers AS c ON o.CustomerID = c.CustomerID;

-- Distribution Functions: PERCENT_RANK() និង CUME_DIST() លើតម្លៃទំនិញ
SELECT
    ProductName,
    UnitPrice,
    CAST(PERCENT_RANK() OVER (ORDER BY UnitPrice) * 100 AS DECIMAL(5,1)) AS PercentRankPct,
    CAST(CUME_DIST()    OVER (ORDER BY UnitPrice) * 100 AS DECIMAL(5,1)) AS CumulativeDistPct
FROM dbo.Products;`
              },
              {
                type: "callout",
                variant: "warning",
                title: "អន្ទាក់ញឹកញាប់បំផុតជាមួយ LAST_VALUE()!",
                html: "<p>បើអ្នកមិនសរសេរ Frame Clause ទេ តម្លៃលំនាំដើម (Default) ពេលមាន <code>ORDER BY</code> គឺ <code>RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW</code> មានន័យថា <code>LAST_VALUE()</code> នឹងត្រឡប់<strong>តម្លៃជួរបច្ចុប្បន្នជានិច្ច</strong>! ដើម្បីឱ្យវាយកជួរចុងក្រោយពិតប្រាកដនៃ Partition ត្រូវបន្ថែម <code>ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING</code> ជានិច្ច។</p>"
              }
            ]
          },
          {
            id: "window-frame-clauses",
            heading: "៤. Aggregate Window Functions & Frame Clauses (ROWS vs RANGE, Running Total & Moving Average)",
            blocks: [
              {
                type: "p",
                html: "<strong>Window Frame</strong> កំណត់ថា តើជួរដេកណាខ្លះជុំវិញជួរបច្ចុប្បន្នត្រូវយកមកគណនាក្នុង <code>SUM()</code>, <code>AVG()</code>, <code>MIN()</code>, <code>MAX()</code> ឬ <code>COUNT()</code>៖"
              },
              {
                type: "table",
                caption: "ភាពខុសគ្នារវាង ROWS និង RANGE ក្នុង Window Frame",
                headers: ["លក្ខណៈ", "ROWS BETWEEN ...", "RANGE BETWEEN ..."],
                rows: [
                  ["មូលដ្ឋានគណនា", "រាប់តាម<strong>ទីតាំងជួរដេកពិត</strong> (Physical rows)", "រាប់តាម<strong>តម្លៃក្នុង ORDER BY</strong> (Logical peers)"],
                  ["ពេលមានតម្លៃស្ទួន (Ties)", "បូកបន្តម្តងមួយជួរយ៉ាងច្បាស់លាស់", "បូកជួរដែលមានតម្លៃ ORDER BY ស្មើគ្នាចូលគ្នាទាំងអស់"],
                  ["ល្បឿន (Performance)", "<strong>លឿនជាងខ្លាំង</strong> (ប្រើ Memory តិចជាង)", "យឺតជាង (ជារឿយៗបង្កើត On-disk Worktable ក្នុង tempdb)"],
                  ["អនុសាសន៍", "ប្រើ <code>ROWS BETWEEN</code> ជានិច្ចសម្រាប់ Running Total &amp; Moving Average!", "ប្រើតែពេលពិតជាចង់បូក Peers មានថ្ងៃដូចគ្នាចូលគ្នា"]
                ]
              },
              {
                type: "code",
                caption: "គណនា Running Total, 3-Order Moving Average និងភាគរយនៃការលក់សរុប (% of Total)",
                lang: "T-SQL",
                code: `SELECT
    OrderID,
    CAST(OrderDate AS DATE) AS OrderDate,
    TotalAmount,
    -- ១. Running Total (ផលបូកយោងពីដំបូងរហូតដល់ជួរបច្ចុប្បន្ន)
    SUM(TotalAmount) OVER (
        ORDER BY OrderDate, OrderID
        ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
    ) AS RunningTotal,

    -- ២. Moving Average 3 វិក្កយបត្រចុងក្រោយ (ជួរមុន 2 + ជួរបច្ចុប្បន្ន)
    CAST(AVG(TotalAmount) OVER (
        ORDER BY OrderDate, OrderID
        ROWS BETWEEN 2 PRECEDING AND CURRENT ROW
    ) AS DECIMAL(12,2)) AS MovingAvg3Orders,

    -- ៣. ភាគរយនៃវិក្កយបត្រនីមួយៗធៀបនឹងចំណូលសរុបទាំងអស់ (% of Grand Total)
    CAST(
        TotalAmount * 100.0 / NULLIF(SUM(TotalAmount) OVER (), 0)
        AS DECIMAL(5,2)
    ) AS PctOfTotalRevenue
FROM dbo.Orders
ORDER BY OrderDate, OrderID;`
              }
            ]
          },
          {
            id: "sql2022-window-clause-and-perf",
            heading: "៥. SQL Server 2022 Named WINDOW Clause និងការបង្កើនល្បឿន (POC Index)",
            blocks: [
              {
                type: "p",
                html: "ចាប់ពី <strong>SQL Server 2022</strong> ឡើងទៅ អ្នកអាចប្រកាសឈ្មោះ Window តែម្តងដោយប្រើឃ្លា <code>WINDOW</code> នៅក្រោម <code>WHERE/GROUP BY</code> ដើម្បីកុំឱ្យសរសេរ <code>OVER (PARTITION BY ... ORDER BY ...)</code> ដដែលៗច្រើនដង ព្រមទាំងគាំទ្រ <code>IGNORE NULLS</code> លើ <code>FIRST_VALUE/LAST_VALUE/LAG/LEAD</code> ផងដែរ។"
              },
              {
                type: "code",
                caption: "SQL Server 2022 Named WINDOW Clause + ការបង្កើត POC Index បង្កើនល្បឿន Window Functions",
                lang: "T-SQL",
                code: `-- ១. SQL Server 2022៖ កំណត់ឈ្មោះ Window w តែម្តង ប្រើបានច្រើន Functions!
SELECT
    CustomerID,
    OrderID,
    OrderDate,
    TotalAmount,
    ROW_NUMBER() OVER w                                                  AS OrderSeq,
    LAG(TotalAmount, 1, 0) OVER w                                        AS PrevAmount,
    SUM(TotalAmount) OVER (w ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS CustRunningTotal
FROM dbo.Orders
WINDOW w AS (PARTITION BY CustomerID ORDER BY OrderDate, OrderID);

-- ២. គោលការណ៍ POC Index (Partitioning, Ordering, Covering)
-- ជួយឱ្យ SQL Server មិនបាច់ធ្វើ Sort operator ដ៏ធ្ងន់សម្រាប់ Window Function!
CREATE NONCLUSTERED INDEX IX_Orders_POC_Window
ON dbo.Orders (CustomerID ASC, OrderDate ASC, OrderID ASC)  -- P + O
INCLUDE (TotalAmount);                                      -- C (Covering)`
              }
            ]
          }
        ],
        quiz: [
          {
            question: "ហេតុអ្វីបានជាការប្រើ ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW ល្អជាងការមិនសរសេរ Frame (Default RANGE) សម្រាប់ Running Total?",
            options: [
              "ព្រោះ ROWS លឿនជាង (មិនបង្កើត Worktable ធ្ងន់ក្នុង tempdb) និងមិនបូកជួរមានតម្លៃស្ទួនចូលគ្នាដូច RANGE ទេ",
              "ព្រោះ RANGE មិនដំណើរការក្នុង SQL Server 2022",
              "ព្រោះ ROWS អាចប្រើក្នុង WHERE បានផ្ទាល់",
              "គ្មានភាពខុសគ្នាទេ"
            ],
            answerIndex: 0,
            explanation: "Default frame ពេលមាន ORDER BY គឺ RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW ដែលជារឿយៗបង្កើត On-disk Spool យឺត និងបូក Peers ស្ទួនគ្នាចូលតែមួយ។ ROWS BETWEEN លឿនជាង និងត្រឹមត្រូវតាមជួរនីមួយៗ។"
          },
          {
            question: "ដើម្បីឱ្យ LAST_VALUE(UnitPrice) OVER (PARTITION BY CategoryID ORDER BY UnitPrice) ត្រឡប់តម្លៃថ្លៃបំផុតពិតប្រាកដក្នុងប្រភេទនីមួយៗ តើត្រូវបន្ថែមអ្វី?",
            options: [
              "GROUP BY CategoryID",
              "ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING",
              "DISTINCT",
              "TOP (1)"
            ],
            answerIndex: 1,
            explanation: "បើគ្មាន Frame ច្បាស់លាស់ LAST_VALUE() មើលត្រឹម CURRENT ROW ប៉ុណ្ណោះ។ ការបន្ថែម ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING ធ្វើឱ្យវាមើលដល់ជួរចុងក្រោយនៃ Partition។"
          },
          {
            question: "តើអ្វីជាអត្ថន័យនៃ POC Index សម្រាប់បង្កើនល្បឿន Window Functions?",
            options: [
              "Primary, Output, Clustered",
              "Partitioning columns, Ordering columns, Covering (INCLUDE) columns",
              "Page, Offset, Cache",
              "Procedure, Object, Cursor"
            ],
            answerIndex: 1,
            explanation: "POC Index ដាក់ Partitioning columns ជា Key ដំបូង បន្ទាប់មក Ordering columns និង INCLUDE នូវ Covering columns ដើម្បីលុបបំបាត់ Sort operator ក្នុង Execution Plan។"
          }
        ]
      }
    ]
  });
})();
