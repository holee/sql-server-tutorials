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
        id: "07-select-where-orderby",
        number: 7,
        shortTitle: "SELECT, WHERE, ORDER BY & Pagination",
        title: "មេរៀនទី ៧៖ ការទាញយកទិន្នន័យមូលដ្ឋាន (SELECT, WHERE, ORDER BY)",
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
        id: "08-joins-and-set-operators",
        number: 8,
        shortTitle: "SQL JOINS និង Set Operators",
        title: "មេរៀនទី ៨៖ ការភ្ជាប់តារាងច្រើនចូលគ្នា (SQL JOINS & Set Operators)",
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
        id: "09-aggregates-groupby-functions",
        number: 9,
        shortTitle: "GROUP BY, HAVING & Built-in Functions",
        title: "មេរៀនទី ៩៖ អនុគមន៍សង្ខេប ការចងក្រុម (GROUP BY / HAVING) និង Scalar Functions",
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
        id: "10-subqueries-cte-window-pivot",
        number: 10,
        shortTitle: "Subqueries, CTE, Window Functions & PIVOT",
        title: "មេរៀនទី ១០៖ Subqueries, CTEs, Window Functions និង PIVOT (កម្រិតខ្ពស់)",
        level: "កម្រិតខ្ពស់",
        duration: "៣៥ នាទី",
        summary: "បង្កើនជំនាញវិភាគទិន្នន័យកម្រិតវិជ្ជាជីវៈដោយប្រើ Subquery/EXISTS, Common Table Expressions (CTE & Recursive CTE), Window Functions (ROW_NUMBER, RANK, LAG/LEAD, Running Total) និង PIVOT។",
        objectives: [
          "សរសេរ Scalar Subquery, Correlated Subquery និងជ្រើសរើស EXISTS ជំនួស IN ពេលសមស្រប",
          "សរសេរកូដស្អាតងាយអានដោយ CTE និងដោះស្រាយទិន្នន័យមានថ្នាក់ (Tree/Org Chart) ដោយ Recursive CTE",
          "ប្រើ Window Functions: ROW_NUMBER(), DENSE_RANK(), LAG(), LEAD() និង Running Total",
          "បំប្លែងជួរដេកជាជួរឈររបាយការណ៍ប្រចាំខែដោយ PIVOT"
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
                caption: "Subquery, EXISTS, CTE និង Recursive CTE (រចនាសម្ព័ន្ធប្រភេទទំនិញមានមែកធាង)",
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
            id: "window-functions",
            heading: "២. Window Functions (OVER, PARTITION BY, Ranking & Running Total)",
            blocks: [
              {
                type: "p",
                html: "ខុសពី <code>GROUP BY</code> ដែលបង្រួមជួរដេកចូលគ្នា <strong>Window Functions</strong> គណនាតម្លៃលើក្រុមជួរដេក (Window) ដោយ<strong>រក្សាជួរដេកលម្អិតនីមួយៗទុកដដែល</strong>។ វាជាឧបករណ៍ខ្លាំងបំផុតសម្រាប់ Data Analytics និង Business Intelligence!"
              },
              {
                type: "code",
                caption: "Ranking (Top 2 ក្នុងមួយប្រភេទ), Running Total និង LAG ប្រៀបធៀបការលក់",
                lang: "T-SQL",
                code: `-- ១. រកទំនិញថ្លៃបំផុត ២ មុខនៅក្នុងប្រភេទនីមួយៗ (Top-N per Group)
WITH RankedProducts AS (
    SELECT
        cat.CategoryName,
        p.ProductName,
        p.UnitPrice,
        ROW_NUMBER() OVER (PARTITION BY cat.CategoryName ORDER BY p.UnitPrice DESC) AS RowNum,
        DENSE_RANK() OVER (PARTITION BY cat.CategoryName ORDER BY p.UnitPrice DESC) AS PriceRank
    FROM dbo.Products AS p
    INNER JOIN dbo.Categories AS cat ON p.CategoryID = cat.CategoryID
)
SELECT CategoryName, ProductName, UnitPrice, RowNum, PriceRank
FROM RankedProducts
WHERE RowNum <= 2;

-- ២. គណនាចំណូលបូកយោង (Running Total) និងប្រៀបធៀបនឹងការបញ្ជាទិញមុន (LAG)
SELECT
    OrderID,
    CAST(OrderDate AS DATE) AS OrderDate,
    TotalAmount,
    LAG(TotalAmount, 1, 0) OVER (ORDER BY OrderDate, OrderID) AS PrevOrderAmount,
    TotalAmount - LAG(TotalAmount, 1, 0) OVER (ORDER BY OrderDate, OrderID) AS DiffFromPrev,
    SUM(TotalAmount) OVER (
        ORDER BY OrderDate, OrderID
        ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
    ) AS RunningTotalRevenue
FROM dbo.Orders;`
              },
              {
                type: "table",
                caption: "ភាពខុសគ្នារវាង ROW_NUMBER(), RANK() និង DENSE_RANK() ពេលមានតម្លៃស្មើគ្នា (100, 90, 90, 80)",
                headers: ["ពិន្ទុ", "ROW_NUMBER()", "RANK()", "DENSE_RANK()"],
                rows: [
                  ["100", "1", "1", "1"],
                  ["90", "2", "2", "2"],
                  ["90", "3", "2", "2"],
                  ["80", "4", "4 (លោតលេខ 3)", "3 (មិនលោតលេខ)"]
                ]
              }
            ]
          },
          {
            id: "pivot-reporting",
            heading: "៣. ការបង្កើតតារាងរបាយការណ៍ឆ្លាស់ជួរដោយ PIVOT",
            blocks: [
              {
                type: "code",
                caption: "បំប្លែងចំណូលតាមស្ថានភាព ឬខែ ឱ្យទៅជាជួរឈររបាយការណ៍",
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
            question: "ប្រសិនបើអ្នកចង់គណនា Running Total (ផលបូកយោងបន្តបន្ទាប់) ដោយនៅតែបង្ហាញជួរវិក្កយបត្រលម្អិតគ្រប់ជួរ តើត្រូវប្រើមុខងារណាមួយ?",
            options: [
              "GROUP BY OrderDate",
              "SUM(TotalAmount) OVER (ORDER BY OrderDate ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)",
              "DISTINCT SUM(TotalAmount)",
              "HAVING SUM(TotalAmount) > 0"
            ],
            answerIndex: 1,
            explanation: "Window Function SUM(...) OVER (ORDER BY ... ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) គណនាផលបូកបន្តបន្ទាប់ដោយរក្សាជួរដេកដើមទាំងអស់។"
          }
        ]
      }
    ]
  });
})();
