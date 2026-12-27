(function () {
  "use strict";
  window.SQL_COURSE_PARTS = window.SQL_COURSE_PARTS || [];

  window.SQL_COURSE_PARTS.push({
    id: "part-6",
    partNumber: "ផ្នែកទី ៦",
    title: "គម្រោងជាក់ស្តែង និងឯកសារយោងរហ័ស (Capstone & Cheat Sheet)",
    description: "ផ្គុំជំនាញទាំងអស់ពីមេរៀនទី ១ ដល់ ១៩ បង្កើតប្រព័ន្ធ Checkout/POS ជាក់ស្តែងជាមួយ Transaction, របាយការណ៍អាជីវកម្ម និងតារាងសង្ខេបពាក្យបញ្ជា T-SQL និង Docker។",
    lessons: [
      {
        id: "20-capstone-pos-and-cheatsheet",
        number: 20,
        shortTitle: "គម្រោង POS ជាក់ស្តែង & T-SQL Cheat Sheet",
        title: "មេរៀនទី ២០៖ គម្រោងជាក់ស្តែង (ប្រព័ន្ធលក់ POS) និងតារាងសង្ខេប T-SQL",
        level: "គម្រោងជាក់ស្តែង",
        duration: "៣៥ នាទី",
        summary: "បង្កើត Stored Procedure ចេញវិក្កយបត្រ POS ពេញលេញដោយប្រើ Table-Valued Parameter, Transaction, កាត់ស្តុកដោយសុវត្ថិភាព, របាយការណ៍ BI និង T-SQL Quick Reference Cheat Sheet។",
        objectives: [
          "បង្កើត Table-Valued Parameter (TVP) ដើម្បីផ្ញើបញ្ជីទំនិញច្រើនមុខចូល Stored Procedure តែម្តង",
          "សរសេរ Stored Procedure ចេញវិក្កយបត្រ (Checkout) ជាមួយ Transaction, ពិនិត្យស្តុក និងកាត់ស្តុកដោយសុវត្ថិភាព",
          "សរសេរ Queries របាយការណ៍អាជីវកម្មសំខាន់ៗប្រចាំហាង",
          "ប្រើប្រាស់តារាងសង្ខេប T-SQL Cheat Sheet សម្រាប់ការងារប្រចាំថ្ងៃ"
        ],
        sections: [
          {
            id: "pos-checkout-procedure",
            heading: "១. គម្រោងជាក់ស្តែង៖ ប្រព័ន្ធចេញវិក្កយបត្រ និងកាត់ស្តុកស្វ័យប្រវត្តិ (Checkout)",
            blocks: [
              {
                type: "p",
                html: "ក្នុងប្រព័ន្ធ POS ឬ E-Commerce ពិតប្រាកដ អតិថិជនម្នាក់អាចទិញទំនិញច្រើនមុខក្នុងវិក្កយបត្រតែមួយ។ ខាងក្រោមនេះជាដំណោះស្រាយកម្រិតវិជ្ជាជីវៈក្នុង SQL Server ដោយប្រើ <strong>User-Defined Table Type (TVP)</strong>, <strong>Transaction</strong>, <strong>UPDLOCK</strong> និង <strong>TRY...CATCH</strong>៖"
              },
              {
                type: "code",
                caption: "បង្កើត Table Type និង Stored Procedure ចេញវិក្កយបត្រពេញលេញលើ ShopKH",
                lang: "T-SQL",
                code: `USE ShopKH;
GO

-- ១. បង្កើត User-Defined Table Type សម្រាប់ទទួលបញ្ជីទំនិញពីកន្ត្រក (Cart)
IF TYPE_ID(N'dbo.CartItemType') IS NULL
BEGIN
    CREATE TYPE dbo.CartItemType AS TABLE (
        ProductID INT NOT NULL PRIMARY KEY,
        Quantity  INT NOT NULL CHECK (Quantity > 0)
    );
END;
GO

-- ២. Stored Procedure បង្កើតវិក្កយបត្រ + ផ្ទៀងផ្ទាត់ស្តុក + កាត់ស្តុកក្នុង Transaction តែមួយ
CREATE OR ALTER PROCEDURE dbo.usp_PlaceOrder
    @CustomerID INT,
    @Items      dbo.CartItemType READONLY,
    @NewOrderID INT OUTPUT
AS
BEGIN
    SET NOCOUNT ON;
    SET XACT_ABORT ON;

    IF NOT EXISTS (SELECT 1 FROM @Items)
        THROW 52001, N'កន្ត្រកទំនិញទទេ! សូមជ្រើសរើសទំនិញយ៉ាងតិច ១ មុខ។', 1;

    IF NOT EXISTS (SELECT 1 FROM dbo.Customers WHERE CustomerID = @CustomerID)
        THROW 52002, N'រកមិនឃើញព័ត៌មានអតិថិជននេះទេ!', 1;

    BEGIN TRY
        BEGIN TRANSACTION;

        -- ពិនិត្យស្តុក និង Lock ជួរទំនិញពាក់ព័ន្ធ (ការពារលក់លើសស្តុកពេលមានអ្នកទិញព្រមគ្នា)
        IF EXISTS (
            SELECT 1
            FROM @Items AS cart
            LEFT JOIN dbo.Products AS p WITH (UPDLOCK, HOLDLOCK)
                   ON cart.ProductID = p.ProductID AND p.IsActive = 1
            WHERE p.ProductID IS NULL OR p.StockQty < cart.Quantity
        )
        BEGIN
            THROW 52003, N'ទំនិញមួយចំនួនអស់ស្តុក ឬមិនសកម្ម! ការបញ្ជាទិញត្រូវបានបោះបង់។', 1;
        END;

        -- គណនាសរុបប្រាក់ពីតម្លៃពិតក្នុង Database (កុំជឿតម្លៃផ្ញើមកពី Client!)
        DECLARE @TotalAmount DECIMAL(12,2);
        SELECT @TotalAmount = SUM(cart.Quantity * p.UnitPrice)
        FROM @Items AS cart
        INNER JOIN dbo.Products AS p ON cart.ProductID = p.ProductID;

        -- បង្កើតក្បាលវិក្កយបត្រ (Orders)
        INSERT INTO dbo.Orders (CustomerID, Status, TotalAmount)
        VALUES (@CustomerID, N'បានបង់ប្រាក់', @TotalAmount);

        SET @NewOrderID = SCOPE_IDENTITY();

        -- បញ្ចូលលម្អិតទំនិញ (OrderItems)
        INSERT INTO dbo.OrderItems (OrderID, ProductID, Quantity, UnitPrice)
        SELECT @NewOrderID, cart.ProductID, cart.Quantity, p.UnitPrice
        FROM @Items AS cart
        INNER JOIN dbo.Products AS p ON cart.ProductID = p.ProductID;

        -- កាត់ស្តុកទំនិញ
        UPDATE p
        SET p.StockQty = p.StockQty - cart.Quantity
        FROM dbo.Products AS p
        INNER JOIN @Items AS cart ON p.ProductID = cart.ProductID;

        COMMIT TRANSACTION;
    END TRY
    BEGIN CATCH
        IF XACT_STATE() <> 0
            ROLLBACK TRANSACTION;
        THROW;
    END CATCH;
END;
GO

-- ៣. សាកល្បងបញ្ជាទិញទំនិញ ២ មុខព្រមគ្នា!
DECLARE @MyCart dbo.CartItemType;
INSERT INTO @MyCart (ProductID, Quantity) VALUES (2, 1), (5, 2);

DECLARE @OrderID INT;
EXEC dbo.usp_PlaceOrder
    @CustomerID = 2,
    @Items      = @MyCart,
    @NewOrderID = @OrderID OUTPUT;

SELECT * FROM dbo.vw_OrderDetails WHERE OrderID = @OrderID;`
              }
            ]
          },
          {
            id: "business-analytics-queries",
            heading: "២. Queries របាយការណ៍អាជីវកម្ម (Executive BI Queries)",
            blocks: [
              {
                type: "code",
                caption: "របាយការណ៍ចំណូលប្រចាំខែ ទំនិញលក់ដាច់បំផុត Top 3 និងការជូនដំណឹងស្តុកជិតអស់",
                lang: "T-SQL",
                code: `-- ១. ទំនិញលក់ដាច់បំផុត Top 3 តាមចំណូលសរុប
SELECT TOP (3)
    p.ProductName,
    cat.CategoryName,
    SUM(oi.Quantity)                AS UnitsSold,
    SUM(oi.Quantity * oi.UnitPrice) AS TotalRevenue,
    p.StockQty                      AS RemainingStock
FROM dbo.OrderItems AS oi
INNER JOIN dbo.Products   AS p   ON oi.ProductID  = p.ProductID
INNER JOIN dbo.Categories AS cat ON p.CategoryID  = cat.CategoryID
GROUP BY p.ProductName, cat.CategoryName, p.StockQty
ORDER BY TotalRevenue DESC;

-- ២. របាយការណ៍ចំណូលប្រចាំខែ និងអត្រាកំណើនធៀបខែមុន (%)
WITH MonthlySales AS (
    SELECT
        FORMAT(OrderDate, 'yyyy-MM') AS YearMonth,
        COUNT(OrderID)               AS OrderCount,
        SUM(TotalAmount)             AS Revenue
    FROM dbo.Orders
    GROUP BY FORMAT(OrderDate, 'yyyy-MM')
)
SELECT
    YearMonth,
    OrderCount,
    Revenue,
    LAG(Revenue) OVER (ORDER BY YearMonth) AS PrevMonthRevenue,
    CAST(
        (Revenue - LAG(Revenue) OVER (ORDER BY YearMonth)) * 100.0
        / NULLIF(LAG(Revenue) OVER (ORDER BY YearMonth), 0)
        AS DECIMAL(6,2)
    ) AS GrowthPct
FROM MonthlySales
ORDER BY YearMonth;`
              }
            ]
          },
          {
            id: "tsql-cheatsheet",
            heading: "៣. តារាងសង្ខេបពាក្យបញ្ជា T-SQL (Quick Reference Cheat Sheet)",
            blocks: [
              {
                type: "table",
                caption: "ឯកសារយោងរហ័ស T-SQL សម្រាប់ការងារប្រចាំថ្ងៃ",
                headers: ["ប្រភេទ", "ពាក្យបញ្ជា / Syntax", "ការប្រើប្រាស់សង្ខេប"],
                rows: [
                  ["<strong>DDL</strong>", "<code>CREATE / ALTER / DROP TABLE</code>", "បង្កើត កែប្រែ និងលុបតារាង"],
                  ["<strong>Unicode ខ្មែរ</strong>", "<code>NVARCHAR(n)</code> + <code>N'អក្សរខ្មែរ'</code>", "រក្សាទុកអក្សរខ្មែរកុំឱ្យចេញ ???"],
                  ["<strong>DML</strong>", "<code>INSERT / UPDATE / DELETE / MERGE</code>", "បញ្ចូល កែប្រែ លុប និង Upsert ទិន្នន័យ"],
                  ["<strong>Filtering</strong>", "<code>WHERE, IN, BETWEEN, LIKE, IS NULL</code>", "ច្រោះទិន្នន័យតាមលក្ខខណ្ឌ"],
                  ["<strong>Pagination</strong>", "<code>ORDER BY ... OFFSET n ROWS FETCH NEXT m ROWS ONLY</code>", "បែងចែកទំព័រលទ្ធផល"],
                  ["<strong>Joins</strong>", "<code>INNER / LEFT / RIGHT / FULL / CROSS JOIN</code>", "ភ្ជាប់ទិន្នន័យពីច្រើនតារាង"],
                  ["<strong>Grouping</strong>", "<code>GROUP BY ... HAVING ... ROLLUP</code>", "សរុបទិន្នន័យតាមក្រុម និងច្រោះក្រុម"],
                  ["<strong>CTE</strong>", "<code>WITH CteName AS (SELECT ...) SELECT ...</code>", "បំបែក Query ស្មុគស្មាញឱ្យងាយអាន"],
                  ["<strong>Window Ranking</strong>", "<code>ROW_NUMBER() / DENSE_RANK() / NTILE(n) OVER (PARTITION BY ... ORDER BY ...)</code>", "ចំណាត់ថ្នាក់ Top-N per Group និងលុបទិន្នន័យស្ទួន"],
                  ["<strong>Window Frame &amp; BI</strong>", "<code>LAG / LEAD / SUM() OVER (... ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)</code>", "Running Total, Moving Average និងប្រៀបធៀបតាមពេលវេលា"],
                  ["<strong>Programmability</strong>", "<code>VIEW, PROCEDURE, FUNCTION, TRIGGER</code>", "រៀបចំ Logic និង Automation ក្នុង DB"],
                  ["<strong>Transaction</strong>", "<code>SET XACT_ABORT ON; BEGIN TRAN ... COMMIT / ROLLBACK</code>", "ធានា ACID និងសុវត្ថិភាពហិរញ្ញវត្ថុ"],
                  ["<strong>Performance</strong>", "<code>CREATE INDEX ... INCLUDE (...)</code>, <code>SET STATISTICS IO ON</code>", "បង្កើនល្បឿនស្វែងរក និងវិភាគ Query"],
                  ["<strong>Security</strong>", "<code>CREATE LOGIN / USER / ROLE</code>, <code>GRANT / DENY</code>", "គ្រប់គ្រងសិទ្ធិតាម Least Privilege"],
                  ["<strong>Backup</strong>", "<code>BACKUP DATABASE / LOG</code>, <code>RESTORE ... STOPAT</code>", "បម្រុងទុក និងស្តារទិន្នន័យដល់វិនាទីជាក់លាក់"],
                  ["<strong>Docker</strong>", "<code>docker compose up -d</code>, <code>docker exec -it ... sqlcmd -C</code>", "ដំណើរការ SQL Server 2022 លើ Container ជាមួយ Volume"]
                ]
              },
              {
                type: "callout",
                variant: "tip",
                title: "អបអរសាទរ! អ្នកបានបញ្ចប់មេរៀន MS SQL Server ទាំង ២០ មេរៀន!",
                html: "<p>ដើម្បីកាន់តែស្ទាត់ជំនាញ សូមសាកល្បងពង្រីកគម្រោង <code>ShopKH</code> បន្ថែមតារាង <strong>Suppliers (អ្នកផ្គត់ផ្គង់)</strong>, <strong>PurchaseOrders (ការបញ្ជាទិញចូលស្តុក)</strong> និងសរសេររបាយការណ៍គណនាប្រាក់ចំណេញ (Profit = SellingPrice - CostPrice) ដោយខ្លួនឯង។</p>"
              }
            ]
          }
        ],
        quiz: [
          {
            question: "នៅក្នុង Stored Procedure dbo.usp_PlaceOrder ហេតុអ្វីបានជាយើងគណនា @TotalAmount ពីតារាង dbo.Products ក្នុង Database ជំនួសឱ្យការទទួលតម្លៃសរុបផ្ទាល់ពី Client/Frontend?",
            options: [
              "ព្រោះ Frontend មិនចេះគុណលេខ",
              "ដើម្បីការពារសុវត្ថិភាព កុំឱ្យអ្នកប្រើកែប្រែតម្លៃទំនិញក្លែងបន្លំតាម Browser/API Request",
              "ព្រោះ SQL Server មិនអាចទទួល Parameter ប្រភេទ DECIMAL",
              "ដើម្បីឱ្យ Query រត់យឺតជាងមុន"
            ],
            answerIndex: 1,
            explanation: "តម្លៃទំនិញ និងចំនួនទឹកប្រាក់ត្រូវតែផ្ទៀងផ្ទាត់ និងគណនាពីប្រភពពិតក្នុង Server/Database (Server-side Source of Truth) ដើម្បីការពារការក្លែងបន្លំតម្លៃពីភាគី Client។"
          }
        ]
      }
    ]
  });
})();
