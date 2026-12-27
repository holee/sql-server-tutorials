(function () {
  "use strict";
  window.SQL_COURSE_PARTS = window.SQL_COURSE_PARTS || [];

  window.SQL_COURSE_PARTS.push({
    id: "part-4",
    partNumber: "ផ្នែកទី ៤",
    title: "ការសរសេរកម្មវិធី T-SQL (Programmability)",
    description: "រៀនបង្កើត Views, អថេរ និងរង្វិលជុំ, Stored Procedures, User-Defined Functions, Triggers, Transactions (ACID) និងការគ្រប់គ្រង Concurrency/Deadlocks។",
    lessons: [
      {
        id: "13-views",
        number: 13,
        shortTitle: "Views និង Indexed Views",
        title: "មេរៀនទី ១៣៖ Views និងការរៀបចំទិដ្ឋភាពទិន្នន័យ",
        level: "កម្រិតមធ្យម",
        duration: "២០ នាទី",
        summary: "រៀនបង្កើត Virtual Tables ដោយ CREATE OR ALTER VIEW, ការពាររចនាសម្ព័ន្ធដោយ WITH SCHEMABINDING, WITH CHECK OPTION និងបង្កើនល្បឿនដោយ Indexed View។",
        objectives: [
          "យល់ពីតួនាទី និងអត្ថប្រយោជន៍របស់ View (Simplicity, Security, Reusability)",
          "បង្កើត និងកែប្រែ View ដោយ CREATE OR ALTER VIEW",
          "ប្រើ WITH SCHEMABINDING និង WITH CHECK OPTION",
          "បង្កើត Indexed View សម្រាប់របាយការណ៍សង្ខេបដែលត្រូវការល្បឿនលឿន"
        ],
        sections: [
          {
            id: "create-views",
            heading: "១. អ្វីទៅជា View និងរបៀបបង្កើត?",
            blocks: [
              {
                type: "p",
                html: "<strong>View</strong> គឺជា <em>តារាងនិម្មិត (Virtual Table)</em> ដែលរក្សាទុកតែពាក្យបញ្ជា <code>SELECT</code> (មិនផ្ទុកទិន្នន័យស្ទួនលើ Disk ទេ លើកលែងតែ Indexed View)។ វាមានប្រយោជន៍ ៣ ធំៗ៖"
              },
              {
                type: "ul",
                items: [
                  "<strong>ភាពងាយស្រួល៖</strong> បង្រួម Query ដែលមាន JOIN ៤–៥ តារាង ឱ្យសល់ត្រឹម <code>SELECT * FROM dbo.vw_OrderDetails</code>។",
                  "<strong>សុវត្ថិភាព៖</strong> បង្ហាញតែ Columns ដែលអនុញ្ញាត (លាក់ប្រាក់ខែ ឬព័ត៌មានសម្ងាត់) រួចផ្តល់សិទ្ធិឱ្យ User អានតែ View នោះ។",
                  "<strong>ភាពឯកភាព៖</strong> រូបមន្តគណនាប្រាក់ចំណូល ឬពន្ធត្រូវបានកំណត់នៅកន្លែងតែមួយ (Single Source of Truth)។"
                ]
              },
              {
                type: "code",
                caption: "បង្កើត View របាយការណ៍លក់ និង View ការពារដោយ WITH SCHEMABINDING",
                lang: "T-SQL",
                code: `USE ShopKH;
GO

-- ១. បង្កើត ឬកែប្រែ View (គាំទ្រចាប់ពី SQL Server 2016 SP1+)
CREATE OR ALTER VIEW dbo.vw_OrderDetails
AS
SELECT
    o.OrderID,
    o.OrderDate,
    o.Status,
    c.FullName                    AS CustomerName,
    c.City,
    p.ProductName,
    cat.CategoryName,
    oi.Quantity,
    oi.UnitPrice,
    oi.Quantity * oi.UnitPrice    AS LineTotal
FROM dbo.Orders AS o
INNER JOIN dbo.Customers  AS c   ON o.CustomerID  = c.CustomerID
INNER JOIN dbo.OrderItems AS oi  ON o.OrderID     = oi.OrderID
INNER JOIN dbo.Products   AS p   ON oi.ProductID  = p.ProductID
INNER JOIN dbo.Categories AS cat ON p.CategoryID  = cat.CategoryID;
GO

-- ប្រើប្រាស់ View ដូចតារាងធម្មតា
SELECT CustomerName, ProductName, LineTotal
FROM dbo.vw_OrderDetails
WHERE City = N'ភ្នំពេញ';

-- ២. View ដែលការពារមិនឱ្យលុប/កែ Column ដើម (SCHEMABINDING) និងពិនិត្យលក្ខខណ្ឌពេល INSERT/UPDATE
CREATE OR ALTER VIEW dbo.vw_ActiveProducts
WITH SCHEMABINDING
AS
SELECT ProductID, ProductName, CategoryID, UnitPrice, StockQty, IsActive
FROM dbo.Products
WHERE IsActive = 1
WITH CHECK OPTION;  -- ហាម UPDATE ដាក់ IsActive = 0 តាមរយៈ View នេះ
GO`
              }
            ]
          },
          {
            id: "indexed-views",
            heading: "២. Indexed View (Materialized View ក្នុង SQL Server)",
            blocks: [
              {
                type: "p",
                html: "បើអ្នកបង្កើត <code>UNIQUE CLUSTERED INDEX</code> លើ View ដែលមាន <code>WITH SCHEMABINDING</code> នោះ SQL Server នឹងរក្សាទុកលទ្ធផលគណនាទុកជាក់ស្តែងលើ Disk និងធ្វើបច្ចុប្បន្នភាពដោយស្វ័យប្រវត្តិ (ប្រើ <code>COUNT_BIG(*)</code> ជំនួស <code>COUNT(*)</code>)។ វាជួយឱ្យរបាយការណ៍ <code>SUM</code> លើទិន្នន័យរាប់លានជួររត់ត្រឹមប៉ុន្មានមីលីវិនាទី!"
              },
              {
                type: "code",
                caption: "ឧទាហរណ៍បង្កើត Indexed View សម្រាប់សង្ខេបការលក់តាមទំនិញ",
                lang: "T-SQL",
                code: `CREATE OR ALTER VIEW dbo.vw_ProductSalesSummary
WITH SCHEMABINDING
AS
SELECT
    oi.ProductID,
    COUNT_BIG(*)                        AS LineCount,
    SUM(oi.Quantity)                    AS TotalQtySold,
    SUM(oi.Quantity * oi.UnitPrice)     AS TotalRevenue
FROM dbo.OrderItems AS oi
GROUP BY oi.ProductID;
GO

CREATE UNIQUE CLUSTERED INDEX IX_vw_ProductSalesSummary_ProductID
ON dbo.vw_ProductSalesSummary (ProductID);
GO`
              }
            ]
          }
        ],
        quiz: [
          {
            question: "តើជម្រើស WITH SCHEMABINDING នៅក្នុង View មានប្រយោជន៍អ្វី?",
            options: [
              "លាក់កូដ View កុំឱ្យអ្នកដទៃមើលឃើញ",
              "ការពារមិនឱ្យកែប្រែ ឬលុបតារាង/Column មូលដ្ឋានដែល View កំពុងប្រើ និងជាលក្ខខណ្ឌចាំបាច់សម្រាប់ Indexed View",
              "តម្រៀបទិន្នន័យក្នុង View ដោយស្វ័យប្រវត្តិ",
              "លុបទិន្នន័យស្ទួន"
            ],
            answerIndex: 1,
            explanation: "WITH SCHEMABINDING ភ្ជាប់ View ទៅនឹងរចនាសម្ព័ន្ធតារាងមូលដ្ឋាន ការពារកុំឱ្យមានអ្នកលុប Column ដែលនាំឱ្យ View ខូច ហើយវាក៏ជាលក្ខខណ្ឌចាំបាច់មុនបង្កើត Clustered Index លើ View ផងដែរ។"
          }
        ]
      },
      {
        id: "14-tsql-stored-procedures",
        number: 14,
        shortTitle: "T-SQL Scripting & Stored Procedures",
        title: "មេរៀនទី ១៤៖ អថេរ លក្ខខណ្ឌ រង្វិលជុំ និង Stored Procedures",
        level: "កម្រិតមធ្យម",
        duration: "៣០ នាទី",
        summary: "រៀនសរសេរ T-SQL Control Flow (DECLARE, IF/ELSE, WHILE), Temp Tables (#Temp) vs Table Variables (@Var) និងការបង្កើត Stored Procedures ជាមួយ Input/Output Parameters។",
        objectives: [
          "ប្រើប្រាស់អថេរ (@Variable), IF...ELSE, WHILE និង SET NOCOUNT ON",
          "ជ្រើសរើសប្រើ #TempTable vs @TableVariable បានត្រឹមត្រូវ",
          "បង្កើត Stored Procedures ជាមួយ Input Parameters, Default Values និង OUTPUT Parameters",
          "ការពារការវាយប្រហារ SQL Injection ដោយប្រើ Parameterized Procedures និង sp_executesql"
        ],
        sections: [
          {
            id: "variables-control-flow",
            heading: "១. អថេរ លក្ខខណ្ឌ IF/ELSE និងរង្វិលជុំ WHILE",
            blocks: [
              {
                type: "code",
                caption: "ការប្រកាសអថេរ លក្ខខណ្ឌ និងរង្វិលជុំក្នុង T-SQL",
                lang: "T-SQL",
                code: `DECLARE @MinStock INT = 10;
DECLARE @LowStockCount INT;

SELECT @LowStockCount = COUNT(*)
FROM dbo.Products
WHERE StockQty < @MinStock AND IsActive = 1;

IF @LowStockCount > 0
BEGIN
    PRINT N'ព្រមាន៖ មានទំនិញចំនួន ' + CAST(@LowStockCount AS NVARCHAR(10)) + N' មុខជិតអស់ស្តុក!';
    SELECT ProductID, ProductName, StockQty
    FROM dbo.Products
    WHERE StockQty < @MinStock AND IsActive = 1;
END
ELSE
BEGIN
    PRINT N'ស្តុកទំនិញទាំងអស់នៅមានគ្រប់គ្រាន់។';
END;`
              },
              {
                type: "table",
                caption: "ប្រៀបធៀប Temporary Table (#Temp) vs Table Variable (@TableVar)",
                headers: ["លក្ខណៈ", "Local Temp Table (#Temp)", "Table Variable (@TableVar)"],
                rows: [
                  ["វិសាលភាព (Scope)", "ពេញ Session ឬ Stored Procedure (អាចប្រើក្នុង Sub-proc)", "តែក្នុង Batch ឬ Procedure បច្ចុប្បន្នប៉ុណ្ណោះ"],
                  ["Statistics & Indexes", "មាន Statistics ពេញលេញ អាចបង្កើត Non-clustered Index បាន", "Statistics មានកម្រិត (ល្អសម្រាប់ទិន្នន័យតិច < 100 ជួរ)"],
                  ["Transaction Rollback", "រងផលប៉ះពាល់ពី ROLLBACK", "មិនរងផលប៉ះពាល់ពី ROLLBACK (ល្អសម្រាប់រក្សា Log ពេល Error!)"],
                  ["ពេលណាគួរប្រើ?", "ទិន្នន័យច្រើន រាប់រយដល់រាប់លានជួរ", "ទិន្នន័យតិចតួច ឬប្រើក្នុង Function"]
                ]
              }
            ]
          },
          {
            id: "stored-procedures",
            heading: "២. ការបង្កើត និងហៅប្រើ Stored Procedures",
            blocks: [
              {
                type: "p",
                html: "<strong>Stored Procedure</strong> គឺជាសំណុំកូដ T-SQL ដែលរក្សាទុក និង Compile ផែនការប្រតិបត្តិ (Execution Plan) ទុកក្នុង Database។ វាជួយកាត់បន្ថយចរាចរណ៍ Network, បង្កើនសុវត្ថិភាព (ការពារ SQL Injection) និងប្រមូលផ្តុំ Business Logic ឱ្យស្អាត។"
              },
              {
                type: "code",
                caption: "Stored Procedure ស្វែងរកទំនិញ និងបញ្ចូលអតិថិជនថ្មីជាមួយ OUTPUT Parameter",
                lang: "T-SQL",
                code: `USE ShopKH;
GO

-- ១. Procedure ស្វែងរកទំនិញដោយប្រើ Optional Parameters (មានតម្លៃ Default = NULL)
CREATE OR ALTER PROCEDURE dbo.usp_SearchProducts
    @Keyword    NVARCHAR(100) = NULL,
    @CategoryID INT           = NULL,
    @MaxPrice   DECIMAL(10,2) = NULL
AS
BEGIN
    SET NOCOUNT ON; -- កាត់បន្ថយសារ "(X rows affected)" ដើម្បីបង្កើនល្បឿន Network

    SELECT
        p.ProductID,
        p.ProductName,
        c.CategoryName,
        p.UnitPrice,
        p.StockQty
    FROM dbo.Products AS p
    INNER JOIN dbo.Categories AS c ON p.CategoryID = c.CategoryID
    WHERE p.IsActive = 1
      AND (@Keyword    IS NULL OR p.ProductName LIKE N'%' + @Keyword + N'%')
      AND (@CategoryID IS NULL OR p.CategoryID = @CategoryID)
      AND (@MaxPrice   IS NULL OR p.UnitPrice <= @MaxPrice)
    ORDER BY p.UnitPrice ASC;
END;
GO

-- របៀបហៅប្រើ Procedure ដោយ Named Parameters
EXEC dbo.usp_SearchProducts @Keyword = N'កុំព្យូទ័រ', @MaxPrice = 1300;
GO

-- ២. Procedure បង្កើតអតិថិជន និងបញ្ជូន CustomerID ថ្មីត្រឡប់មកវិញតាម OUTPUT
CREATE OR ALTER PROCEDURE dbo.usp_CreateCustomer
    @FullName      NVARCHAR(120),
    @Phone         VARCHAR(20),
    @City          NVARCHAR(60) = N'ភ្នំពេញ',
    @NewCustomerID INT OUTPUT
AS
BEGIN
    SET NOCOUNT ON;

    IF EXISTS (SELECT 1 FROM dbo.Customers WHERE Phone = @Phone)
    BEGIN
        THROW 50001, N'លេខទូរស័ព្ទនេះត្រូវបានចុះឈ្មោះរួចហើយ!', 1;
    END;

    INSERT INTO dbo.Customers (FullName, Phone, City)
    VALUES (@FullName, @Phone, @City);

    SET @NewCustomerID = SCOPE_IDENTITY(); -- យក ID ដែលទើបបង្កើតក្នុង Scope នេះ
END;
GO

-- សាកល្បងហៅប្រើ OUTPUT Parameter
DECLARE @CreatedID INT;
EXEC dbo.usp_CreateCustomer
    @FullName      = N'ហេង មករា',
    @Phone         = '089-111-999',
    @City          = N'កណ្តាល',
    @NewCustomerID = @CreatedID OUTPUT;

SELECT @CreatedID AS NewlyCreatedCustomerID;`
              },
              {
                type: "callout",
                variant: "warning",
                title: "ប្រើ SCOPE_IDENTITY() ជំនួស @@IDENTITY!",
                html: "<p><code>@@IDENTITY</code> អាចត្រឡប់ ID ខុស ប្រសិនបើតារាងមាន Trigger ដែលទៅ <code>INSERT</code> ចូលតារាង Audit Log ផ្សេងទៀត។ ត្រូវប្រើ <strong><code>SCOPE_IDENTITY()</code></strong> (ឬ <code>OUTPUT inserted.ID</code>) ជានិច្ច ដើម្បីធានាថាយក ID ត្រឹមត្រូវពី <code>INSERT</code> របស់អ្នក។</p>"
              }
            ]
          }
        ],
        quiz: [
          {
            question: "ហេតុអ្វីបានជាអ្នកជំនាញ SQL Server តែងសរសេរ SET NOCOUNT ON នៅដើម Stored Procedure?",
            options: [
              "ដើម្បីហាមមិនឱ្យប្រើ COUNT()",
              "ដើម្បីបិទសារ 'X rows affected' មិនឱ្យផ្ញើត្រឡប់តាម Network ដែលជួយបង្កើនល្បឿន និងការពារកំហុសលើ Client Driver មួយចំនួន",
              "ដើម្បីការពារ SQL Injection",
              "ដើម្បីបើក Transaction ស្វ័យប្រវត្តិ"
            ],
            answerIndex: 1,
            explanation: "SET NOCOUNT ON បញ្ឈប់ការផ្ញើ DONE_IN_PROC messages (X rows affected) សម្រាប់គ្រប់ពាក្យបញ្ជាក្នុង Procedure ដែលជួយបង្កើន Performance យ៉ាងមានប្រសិទ្ធភាព។"
          }
        ]
      },
      {
        id: "15-functions-and-triggers",
        number: 15,
        shortTitle: "Functions (UDF) និង Triggers",
        title: "មេរៀនទី ១៥៖ User-Defined Functions (UDF) និង Triggers",
        level: "កម្រិតមធ្យម",
        duration: "២៥ នាទី",
        summary: "បង្កើត Scalar Function, Inline Table-Valued Function (iTVF), ប្រៀបធៀប Function vs Stored Procedure និងបង្កើត DML Trigger សម្រាប់កត់ត្រា Audit Log ស្វ័យប្រវត្តិ។",
        objectives: [
          "បង្កើត Scalar UDF និង Inline Table-Valued Function (iTVF)",
          "យល់ច្បាស់ពីភាពខុសគ្នារវាង Stored Procedure និង Function",
          "យល់ពីតារាងពិសេស inserted និង deleted នៅក្នុង DML Trigger",
          "បង្កើត Audit Log Trigger កត់ត្រាការផ្លាស់ប្តូរតម្លៃទំនិញដោយស្វ័យប្រវត្តិ"
        ],
        sections: [
          {
            id: "user-defined-functions",
            heading: "១. User-Defined Functions (Scalar vs Inline TVF)",
            blocks: [
              {
                type: "p",
                html: "<strong>User-Defined Function (UDF)</strong> គឺជាអនុគមន៍ដែលអ្នកបង្កើតឡើង ដើម្បីប្រើផ្ទាល់នៅក្នុងឃ្លា <code>SELECT</code>, <code>WHERE</code> ឬ <code>JOIN</code> បាន (ខុសពី Stored Procedure ដែលហៅបានតែតាម <code>EXEC</code>)។ ប៉ុន្តែ Function <strong>មិនអាច</strong>ធ្វើ <code>INSERT/UPDATE/DELETE</code> លើតារាងពិត ឬប្រើ <code>TRY...CATCH</code> បានទេ។"
              },
              {
                type: "code",
                caption: "ឧទាហរណ៍ Scalar Function និង Inline Table-Valued Function (iTVF លឿនជាង!)",
                lang: "T-SQL",
                code: `USE ShopKH;
GO

-- ១. Scalar Function៖ បំប្លែងប្រាក់ដុល្លារទៅជារៀល (អត្រាប្តូរប្រាក់លំនាំដើម 4100)
CREATE OR ALTER FUNCTION dbo.ufn_UsdToKhr (
    @AmountUsd DECIMAL(12,2),
    @Rate      DECIMAL(10,2) = 4100
)
RETURNS DECIMAL(18,0)
AS
BEGIN
    RETURN ROUND(ISNULL(@AmountUsd, 0) * @Rate, 0);
END;
GO

-- ហៅប្រើ Scalar Function (ចាំបាច់ត្រូវសរសេរឈ្មោះ Schema dbo.)
SELECT
    ProductName,
    UnitPrice AS PriceUSD,
    dbo.ufn_UsdToKhr(UnitPrice, DEFAULT) AS PriceKHR
FROM dbo.Products;
GO

-- ២. Inline Table-Valued Function (iTVF)៖ លឿនខ្លាំង ព្រោះ Optimizer អាច Merge ដូច View
CREATE OR ALTER FUNCTION dbo.ufn_GetOrdersByCustomer (@CustomerID INT)
RETURNS TABLE
AS
RETURN (
    SELECT OrderID, OrderDate, Status, TotalAmount
    FROM dbo.Orders
    WHERE CustomerID = @CustomerID
);
GO

SELECT * FROM dbo.ufn_GetOrdersByCustomer(1);`
              }
            ]
          },
          {
            id: "dml-triggers",
            heading: "២. DML Triggers និងប្រព័ន្ធ Audit Log ស្វ័យប្រវត្តិ",
            blocks: [
              {
                type: "p",
                html: "<strong>DML Trigger</strong> គឺជាកូដ T-SQL ដែលដំណើរការដោយស្វ័យប្រវត្តិ រាល់ពេលមានព្រឹត្តិការណ៍ <code>INSERT</code>, <code>UPDATE</code> ឬ <code>DELETE</code> លើតារាង។ នៅក្នុង Trigger មានតារាងនិម្មិតពិសេស ២ ក្នុង RAM៖"
              },
              {
                type: "ul",
                items: [
                  "<code>inserted</code> — ផ្ទុកជួរទិន្នន័យ<strong>ថ្មី</strong> (ពេល <code>INSERT</code> ឬតម្លៃថ្មីពេល <code>UPDATE</code>)។",
                  "<code>deleted</code> — ផ្ទុកជួរទិន្នន័យ<strong>ចាស់</strong> (ពេល <code>DELETE</code> ឬតម្លៃចាស់ពេល <code>UPDATE</code>)។"
                ]
              },
              {
                type: "code",
                caption: "បង្កើតតារាង Audit Log និង AFTER UPDATE Trigger កត់ត្រាការប្តូរតម្លៃទំនិញ",
                lang: "T-SQL",
                code: `-- ១. បង្កើតតារាងកត់ត្រាប្រវត្តិការប្តូរតម្លៃ
CREATE TABLE dbo.ProductPriceAudit (
    AuditID    INT IDENTITY(1,1) PRIMARY KEY,
    ProductID  INT NOT NULL,
    OldPrice   DECIMAL(10,2) NOT NULL,
    NewPrice   DECIMAL(10,2) NOT NULL,
    ChangedBy  NVARCHAR(128) NOT NULL DEFAULT SUSER_SNAME(),
    ChangedAt  DATETIME2(0)  NOT NULL DEFAULT SYSDATETIME()
);
GO

-- ២. បង្កើត Trigger (ត្រូវសរសេរជា Set-based ជានិច្ច ដើម្បីគាំទ្រការ UPDATE ច្រើនជួរព្រមគ្នា!)
CREATE OR ALTER TRIGGER dbo.trg_Products_PriceAudit
ON dbo.Products
AFTER UPDATE
AS
BEGIN
    SET NOCOUNT ON;

    -- ដំណើរការតែពេលមានការប៉ះពាល់ Column UnitPrice ប៉ុណ្ណោះ
    IF NOT UPDATE(UnitPrice) RETURN;

    INSERT INTO dbo.ProductPriceAudit (ProductID, OldPrice, NewPrice)
    SELECT
        i.ProductID,
        d.UnitPrice AS OldPrice,
        i.UnitPrice AS NewPrice
    FROM inserted AS i
    INNER JOIN deleted AS d ON i.ProductID = d.ProductID
    WHERE i.UnitPrice <> d.UnitPrice;
END;
GO

-- ៣. សាកល្បង UPDATE តម្លៃ រួចពិនិត្យតារាង Audit
UPDATE dbo.Products SET UnitPrice = 1299.00 WHERE ProductID = 1;
SELECT * FROM dbo.ProductPriceAudit;`
              },
              {
                type: "callout",
                variant: "warning",
                title: "កំហុសញឹកញាប់បំផុតពេលសរសេរ Trigger!",
                html: "<p>កុំសន្មតថា Trigger ដំណើរការតែលើ ១ ជួរដេក (ឧ. <code>SELECT @id = ProductID FROM inserted</code>)! នៅក្នុង SQL Server <strong>Trigger ដំណើរការ ១ ដងក្នុង ១ Statement</strong> មិនមែន ១ ដងក្នុង ១ ជួរទេ។ ដូច្នេះត្រូវសរសេរជា Set-based (<code>INSERT ... SELECT FROM inserted JOIN deleted</code>) ជានិច្ច!</p>"
              }
            ]
          }
        ],
        quiz: [
          {
            question: "នៅពេលរត់ពាក្យបញ្ជា UPDATE dbo.Products SET UnitPrice = UnitPrice + 10 លើទំនិញចំនួន 50 មុខ តើ AFTER UPDATE Trigger នឹងដំណើរការប៉ុន្មានដង?",
            options: [
              "50 ដង (មួយជួរម្តង)",
              "1 ដងគត់ ដោយតារាង inserted និង deleted ផ្ទុកទិន្នន័យទាំង 50 ជួរ",
              "0 ដង",
              "2 ដង"
            ],
            answerIndex: 1,
            explanation: "SQL Server ប្រើ Statement-level Triggers។ វាដំណើរការតែ 1 ដងប៉ុណ្ណោះសម្រាប់ UPDATE ទាំង 50 ជួរ ដូច្នេះកូដក្នុង Trigger ត្រូវតែសរសេរជា Set-based ជានិច្ច។"
          }
        ]
      },
      {
        id: "16-transactions-error-concurrency",
        number: 16,
        shortTitle: "Transactions, ACID & Error Handling",
        title: "មេរៀនទី ១៦៖ Transactions, ACID, Error Handling និង Concurrency",
        level: "កម្រិតខ្ពស់",
        duration: "៣០ នាទី",
        summary: "ធានាសុវត្ថិភាពប្រតិបត្តិការហិរញ្ញវត្ថុដោយ ACID Transactions, TRY...CATCH, XACT_ABORT, ការយល់ដឹងពី Isolation Levels, Blocking និងការការពារ Deadlocks។",
        objectives: [
          "យល់ច្បាស់ពីគោលការណ៍ ACID ទាំង ៤",
          "សរសេរ Transaction ត្រឹមត្រូវជាមួយ SET XACT_ABORT ON, TRY...CATCH និង XACT_STATE()",
          "អនុវត្តឧទាហរណ៍ផ្ទេរប្រាក់ធនាគារ (Bank Transfer) កុំឱ្យបាត់លុយពេលមាន Error",
          "យល់ពី Isolation Levels (READ COMMITTED, SNAPSHOT, SERIALIZABLE) និង Deadlocks"
        ],
        sections: [
          {
            id: "acid-and-transactions",
            heading: "១. គោលការណ៍ ACID និង TRY...CATCH Transaction Pattern",
            blocks: [
              {
                type: "p",
                html: "<strong>Transaction</strong> គឺជាសំណុំនៃប្រតិបត្តិការ SQL ដែលត្រូវជោគជ័យទាំងអស់គ្នា (<code>COMMIT</code>) ឬបោះបង់ចោលទាំងអស់គ្នា (<code>ROLLBACK</code>)។ ឧទាហរណ៍៖ ការផ្ទេរប្រាក់ \$100 ពីគណនី A ទៅគណនី B — មិនអាចកាត់លុយពី A ហើយដាច់ភ្លើងមិនទាន់បូកចូល B បានឡើយ!"
              },
              {
                type: "ul",
                items: [
                  "<strong>A — Atomicity (ភាពមិនអាចបំបែក)៖</strong> ជោគជ័យទាំងអស់ ឬបរាជ័យទាំងអស់ (All or Nothing)។",
                  "<strong>C — Consistency (ភាពស៊ីសង្វាក់)៖</strong> ទិន្នន័យត្រូវតែគោរពគ្រប់ Constraints, Triggers និង Rules មុន និងក្រោយ Transaction។",
                  "<strong>I — Isolation (ភាពដាច់ដោយឡែក)៖</strong> Transaction ច្រើនដែលរត់ព្រមគ្នាមិនត្រូវរំខានគ្នាបង្កទិន្នន័យខុសឡើយ។",
                  "<strong>D — Durability (ភាពស្ថិតស្ថេរ)៖</strong> ពេល <code>COMMIT</code> ជោគជ័យ ទិន្នន័យត្រូវបានកត់ត្រាជាប់ក្នុង Transaction Log ទោះម៉ាស៊ីនរលត់ភ្លើងភ្លាមក៏មិនបាត់ដែរ។"
                ]
              },
              {
                type: "code",
                caption: "គំរូ Stored Procedure ផ្ទេរប្រាក់តាមស្តង់ដារ Production (XACT_ABORT + TRY/CATCH)",
                lang: "T-SQL",
                code: `CREATE TABLE dbo.BankAccounts (
    AccountID INT PRIMARY KEY,
    OwnerName NVARCHAR(100) NOT NULL,
    Balance   DECIMAL(14,2) NOT NULL CHECK (Balance >= 0)
);

INSERT INTO dbo.BankAccounts VALUES
    (101, N'សុខ ដារ៉ា', 500.00),
    (102, N'ចាន់ ស្រីនាង', 200.00);
GO

CREATE OR ALTER PROCEDURE dbo.usp_TransferMoney
    @FromAccountID INT,
    @ToAccountID   INT,
    @Amount        DECIMAL(14,2)
AS
BEGIN
    SET NOCOUNT ON;
    SET XACT_ABORT ON; -- ឱ្យ SQL Server ធ្វើ Rollback ស្វ័យប្រវត្តិបើមាន Runtime Error ធ្ងន់ធ្ងរ

    IF @Amount <= 0
        THROW 51000, N'ចំនួនទឹកប្រាក់ផ្ទេរត្រូវតែធំជាង 0!', 1;

    BEGIN TRY
        BEGIN TRANSACTION;

        -- កាត់ប្រាក់ពីគណនីអ្នកផ្ញើ (ប្រើ UPDLOCK ការពារ Race Condition)
        UPDATE dbo.BankAccounts WITH (UPDLOCK)
        SET Balance = Balance - @Amount
        WHERE AccountID = @FromAccountID
          AND Balance >= @Amount;

        IF @@ROWCOUNT = 0
            THROW 51001, N'សមតុល្យមិនគ្រប់គ្រាន់ ឬរកមិនឃើញគណនីអ្នកផ្ញើ!', 1;

        -- បូកប្រាក់ចូលគណនីអ្នកទទួល
        UPDATE dbo.BankAccounts
        SET Balance = Balance + @Amount
        WHERE AccountID = @ToAccountID;

        IF @@ROWCOUNT = 0
            THROW 51002, N'រកមិនឃើញគណនីអ្នកទទួល!', 1;

        COMMIT TRANSACTION;
        PRINT N'ការផ្ទេរប្រាក់ជោគជ័យ!';
    END TRY
    BEGIN CATCH
        IF XACT_STATE() <> 0
            ROLLBACK TRANSACTION;

        THROW; -- បញ្ជូន Error ដើមទៅឱ្យ Application ដឹង
    END CATCH;
END;
GO

-- សាកល្បងផ្ទេរ $150 ពី 101 ទៅ 102
EXEC dbo.usp_TransferMoney @FromAccountID = 101, @ToAccountID = 102, @Amount = 150.00;
SELECT * FROM dbo.BankAccounts;`
              }
            ]
          },
          {
            id: "isolation-levels-deadlocks",
            heading: "២. Isolation Levels, Locking និងការការពារ Deadlocks",
            blocks: [
              {
                type: "table",
                caption: "កម្រិត Isolation Levels ក្នុង Microsoft SQL Server",
                headers: ["Isolation Level", "Dirty Read", "Non-Repeatable Read", "Phantom Read", "កំណត់ចំណាំ"],
                rows: [
                  ["<code>READ UNCOMMITTED</code> (ឬ <code>NOLOCK</code>)", "អាចកើត", "អាចកើត", "អាចកើត", "អានទិន្នន័យមិនទាន់ Commit! កុំប្រើសម្រាប់របាយការណ៍លុយ"],
                  ["<code>READ COMMITTED</code> (Default)", "ទេ", "អាចកើត", "អាចកើត", "លំនាំដើមរបស់ SQL Server (ល្អជាងបើបើក RCSI)"],
                  ["<code>REPEATABLE READ</code>", "ទេ", "ទេ", "អាចកើត", "រក្សា Shared Lock រហូតចប់ Transaction"],
                  ["<code>SNAPSHOT</code>", "ទេ", "ទេ", "ទេ", "ប្រើ Row Versioning ក្នុង tempdb (អ្នកអានមិន Block អ្នកសរសេរ!)"],
                  ["<code>SERIALIZABLE</code>", "ទេ", "ទេ", "ទេ", "តឹងរ៉ឹងបំផុត (Lock Range) អាចបង្ក Blocking/Deadlock ងាយ"]
                ]
              },
              {
                type: "callout",
                variant: "tip",
                title: "គន្លឹះកាត់បន្ថយ Deadlock",
                html: "<p><strong>Deadlock</strong> កើតឡើងពេល Session A កាន់ Lock លើតារាង 1 ហើយរង់ចាំតារាង 2 ខណៈ Session B កាន់ Lock លើតារាង 2 ហើយរង់ចាំតារាង 1។ វិធីការពារ៖ (១) រក្សា Transaction ឱ្យខ្លីបំផុត, (២) ធ្វើបច្ចុប្បន្នភាពតារាងតាមលំដាប់ដូចគ្នាគ្រប់ Procedures, (៣) បង្កើត Index ឱ្យត្រឹមត្រូវ និង (៤) ពិចារណាបើក <code>READ_COMMITTED_SNAPSHOT ON</code>។</p>"
              }
            ]
          }
        ],
        quiz: [
          {
            question: "ហេតុអ្វីបានជាការប្រើ WITH (NOLOCK) ឬ READ UNCOMMITTED មានគ្រោះថ្នាក់សម្រាប់របាយការណ៍ហិរញ្ញវត្ថុ?",
            options: [
              "ព្រោះវារត់យឺតជាង SERIALIZABLE",
              "ព្រោះវាអាចអានទិន្នន័យ Dirty Read ដែលមិនទាន់ COMMIT ហើយអាចត្រូវ ROLLBACK វិញ ឬអានជួរស្ទួន/បាត់ជួរ",
              "ព្រោះវាលុបទិន្នន័យចេញពីតារាង",
              "ព្រោះ SQL Server លែងគាំទ្រ NOLOCK"
            ],
            answerIndex: 1,
            explanation: "NOLOCK (READ UNCOMMITTED) អនុញ្ញាតឱ្យអានទិន្នន័យដែលកំពុងកែប្រែមិនទាន់ COMMIT (Dirty Read) ដែលអាចធ្វើឱ្យតួលេខលុយខុស ឬបាត់ជួរពេលមាន Page Split។"
          }
        ]
      }
    ]
  });
})();
