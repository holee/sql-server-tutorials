(function () {
  "use strict";
  window.SQL_COURSE_PARTS = window.SQL_COURSE_PARTS || [];

  window.SQL_COURSE_PARTS.push({
    id: "part-5",
    partNumber: "ផ្នែកទី ៥",
    title: "ការបង្កើនល្បឿន សុវត្ថិភាព និងការគ្រប់គ្រងប្រព័ន្ធ (Performance & DBA)",
    description: "ជំនាញកម្រិតអ្នកជំនាញ DBA៖ B-Tree Indexes, Execution Plans, SARGable Queries, សុវត្ថិភាព Logins/Users/Roles, Data Masking និង Backup/Restore ពេញលេញ។",
    lessons: [
      {
        id: "15-indexes-performance-tuning",
        number: 15,
        shortTitle: "Indexes និង Performance Tuning",
        title: "មេរៀនទី ១៥៖ Indexes និងការបង្កើនល្បឿន Query (Performance Tuning)",
        level: "កម្រិតខ្ពស់",
        duration: "៣០ នាទី",
        summary: "យល់ដឹងពី B-Tree Index, Clustered vs Non-Clustered Index, Covering Index (INCLUDE), ការអាន Execution Plan, SARGable Queries និងការថែទាំ Index។",
        objectives: [
          "យល់ពីភាពខុសគ្នារវាង Clustered Index និង Non-Clustered Index",
          "បង្កើត Composite Index, Covering Index (INCLUDE) និង Filtered Index",
          "ប្រើ SET STATISTICS IO, TIME ON និង Execution Plan ដើម្បីរកកន្លែងយឺត",
          "សរសេរ SARGable Queries ដើម្បីឱ្យ SQL Server ប្រើ Index Seek ជំនួស Table/Index Scan"
        ],
        sections: [
          {
            id: "clustered-vs-nonclustered",
            heading: "១. Clustered Index vs Non-Clustered Index",
            blocks: [
              {
                type: "p",
                html: "<strong>Index</strong> ប្រៀបដូចជា <em>លិបិក្រមនៅចុងសៀវភៅ</em>។ ជំនួសឱ្យការបើកអានគ្រប់ទំព័រ (Table Scan) SQL Server អាចលោតត្រង់ទៅរកទិន្នន័យបានភ្លាមៗ (Index Seek) តាមរយៈរចនាសម្ព័ន្ធ <strong>B-Tree</strong>។"
              },
              {
                type: "table",
                caption: "ប្រៀបធៀប Clustered Index និង Non-Clustered Index",
                headers: ["លក្ខណៈ", "Clustered Index", "Non-Clustered Index"],
                rows: [
                  ["ចំនួនក្នុង ១ តារាង", "<strong>បានតែ ១ គត់</strong> (ជាទូទៅបង្កើតដោយ Primary Key)", "បានដល់ 999 (ប៉ុន្តែគួរដាក់តែ 3–6 ដែលចាំបាច់)"],
                  ["របៀបរៀបទិន្នន័យ", "តម្រៀបទិន្នន័យតារាងពិតលើ Disk តាម Key នោះផ្ទាល់", "បង្កើតរចនាសម្ព័ន្ធ B-Tree ដាច់ដោយឡែក ហើយចង្អុលទៅ Clustered Key"],
                  ["ទំហំ Storage", "មិនត្រូវការកន្លែងផ្ទុកតារាងបន្ថែម", "ត្រូវការទំហំ Disk បន្ថែម និងបង្កើនបន្ទុកពេល INSERT/UPDATE/DELETE"],
                  ["ប្រសិទ្ធភាព", "លឿនបំផុតសម្រាប់ Range Query (BETWEEN, ORDER BY)", "លឿនខ្លាំងសម្រាប់ការស្វែងរកតាម Column ផ្សេងៗ (Phone, Email, Date)"]
                ]
              },
              {
                type: "code",
                caption: "បង្កើត Covering Index (INCLUDE) និង Filtered Index",
                lang: "T-SQL",
                code: `USE ShopKH;
GO

-- ១. Covering Index ជាមួយ INCLUDE (ជួយលុបបំបាត់ Key Lookup ដ៏យឺត!)
-- ឧ. Query តែងស្វែងរក Orders តាម CustomerID + OrderDate ហើយទាញ Status និង TotalAmount
CREATE NONCLUSTERED INDEX IX_Orders_CustomerID_OrderDate
ON dbo.Orders (CustomerID ASC, OrderDate DESC)
INCLUDE (Status, TotalAmount);

-- ២. Filtered Index៖ ដាក់ Index តែលើទំនិញកំពុងសកម្ម (IsActive = 1) -> ទំហំតូច និងលឿនជាង!
CREATE NONCLUSTERED INDEX IX_Products_Active_Category
ON dbo.Products (CategoryID, UnitPrice)
INCLUDE (ProductName, StockQty)
WHERE IsActive = 1;

-- ៣. វាស់វែងល្បឿន និងចំនួនទំព័រអាន (Logical Reads)
SET STATISTICS IO, TIME ON;

SELECT OrderID, OrderDate, Status, TotalAmount
FROM dbo.Orders
WHERE CustomerID = 1
ORDER BY OrderDate DESC;

SET STATISTICS IO, TIME OFF;`
              }
            ]
          },
          {
            id: "sargable-queries",
            heading: "២. SARGable Queries — របៀបសរសេរ WHERE កុំឱ្យខូច Index!",
            blocks: [
              {
                type: "p",
                html: "<strong>SARGable (Search ARGument-able)</strong> មានន័យថា ការសរសេរលក្ខខណ្ឌ <code>WHERE</code> ដោយ<strong>មិនយក Function ទៅរុំលើ Column ដែលមាន Index</strong>។ បើអ្នកយក Function ទៅរុំលើ Column នោះ SQL Server ត្រូវបង្ខំចិត្តស្កេនគ្រប់ជួរ (Index Scan) ជំនួសឱ្យ Index Seek!"
              },
              {
                type: "code",
                caption: "ប្រៀបធៀបកូដមិនល្អ (Non-SARGable) ធៀបនឹងកូដលឿន (SARGable)",
                lang: "T-SQL",
                code: `-- ❌ យឺត (Non-SARGable)៖ រុំ Column ដោយ YEAR() -> មិនអាចប្រើ Index Seek បាន!
SELECT OrderID, TotalAmount
FROM dbo.Orders
WHERE YEAR(OrderDate) = 2026 AND MONTH(OrderDate) = 1;

-- ✅ លឿន (SARGable)៖ ប្រើជួរកាលបរិច្ឆេទ -> ប្រើ Index Seek ភ្លាមៗ!
SELECT OrderID, TotalAmount
FROM dbo.Orders
WHERE OrderDate >= '2026-01-01'
  AND OrderDate <  '2026-02-01';

-- ❌ យឺត៖ សញ្ញា % នៅខាងដើម -> មិនអាចប្រើ Index Seek លើឈ្មោះបាន
SELECT ProductName FROM dbo.Products WHERE ProductName LIKE N'%ThinkPad%';

-- ✅ លឿន៖ ស្វែងរកផ្តើមដោយពាក្យ (Prefix Search) -> អាចប្រើ Index Seek
SELECT ProductName FROM dbo.Products WHERE ProductName LIKE N'កុំព្យូទ័រ%';`
              },
              {
                type: "callout",
                variant: "tip",
                title: "ការថែទាំ Index (Index Maintenance)",
                html: "<p>ពេលតារាងមាន <code>INSERT/UPDATE/DELETE</code> ច្រើន Index នឹងកើត Fragmentation។ គោលការណ៍ទូទៅរបស់ DBA៖ Fragmentation <strong>5%–30%</strong> → ប្រើ <code>ALTER INDEX ... REORGANIZE</code>; Fragmentation <strong>&gt; 30%</strong> → ប្រើ <code>ALTER INDEX ... REBUILD</code> ព្រមទាំងធ្វើ <code>UPDATE STATISTICS</code> ជាប្រចាំ។</p>"
              }
            ]
          }
        ],
        quiz: [
          {
            question: "តើឃ្លា WHERE មួយណាដែលជា SARGable (អាចប្រើ Index Seek លើ OrderDate បាន)?",
            options: [
              "WHERE YEAR(OrderDate) = 2026",
              "WHERE CAST(OrderDate AS DATE) = '2026-01-15'",
              "WHERE OrderDate >= '2026-01-15' AND OrderDate < '2026-01-16'",
              "WHERE DATEDIFF(DAY, OrderDate, GETDATE()) = 0"
            ],
            answerIndex: 2,
            explanation: "ការប្រៀបធៀប OrderDate ដោយផ្ទាល់ជាមួយជួរកាលបរិច្ឆេទ (>= និង <) មិនប្រើ Function រុំលើ Column ទេ ដូច្នេះ SQL Server អាចប្រើ Index Seek បានយ៉ាងលឿន។"
          }
        ]
      },
      {
        id: "16-security-logins-users-roles",
        number: 16,
        shortTitle: "សុវត្ថិភាព Logins, Users, Roles & Masking",
        title: "មេរៀនទី ១៦៖ សុវត្ថិភាព Database (Logins, Users, Roles & Data Protection)",
        level: "កម្រិតខ្ពស់",
        duration: "២៥ នាទី",
        summary: "យល់ពីគំរូសុវត្ថិភាព ២ កម្រិត (Server Login vs Database User), ការផ្តល់សិទ្ធិ GRANT/REVOKE/DENY, Principle of Least Privilege និង Dynamic Data Masking (DDM)។",
        objectives: [
          "បែងចែកភាពខុសគ្នារវាង Server Login និង Database User",
          "បង្កើត Custom Database Role និងកំណត់សិទ្ធិ GRANT / REVOKE / DENY",
          "អនុវត្តគោលការណ៍ Principle of Least Privilege សម្រាប់គណនី Application",
          "ការពារទិន្នន័យរសើបដោយ Dynamic Data Masking (DDM) និងស្គាល់ TDE"
        ],
        sections: [
          {
            id: "two-tier-security",
            heading: "១. ស្ថាបត្យកម្មសុវត្ថិភាព ២ កម្រិត៖ Login vs User",
            blocks: [
              {
                type: "p",
                html: "អ្នកអាចស្រមៃថា SQL Server ប្រៀបដូចជាអគារធំមួយ៖"
              },
              {
                type: "ul",
                items: [
                  "<strong>Server Login (កម្រិតអគារ — Authentication)៖</strong> ជាកាតចូលអគារ អនុញ្ញាតឱ្យភ្ជាប់ចូល SQL Server Instance។ ផ្ទុកក្នុង Database <code>master</code>។",
                  "<strong>Database User (កម្រិតបន្ទប់ — Authorization)៖</strong> ជាសោចូលបន្ទប់ (Database ជាក់លាក់ដូចជា <code>ShopKH</code>) ដែលភ្ជាប់ (Mapped) ទៅកាន់ Login ណាមួយ។",
                  "<strong>Role (ក្រុមសិទ្ធិ)៖</strong> ជំនួសឱ្យការផ្តល់សិទ្ធិម្តងម្នាក់ យើងផ្តល់សិទ្ធិទៅ Role (ឧ. <code>role_SalesReader</code>) រួចបញ្ចូល Users ចូលក្នុង Role នោះ។"
                ]
              },
              {
                type: "code",
                caption: "បង្កើត Login, User, Custom Role និងកំណត់សិទ្ធិ Least Privilege",
                lang: "T-SQL",
                code: `-- ១. បង្កើត Server Login នៅក្នុង master
USE master;
GO
CREATE LOGIN AppShopReader
WITH PASSWORD = N'Str0ng!Khmer#Pass2026',
     CHECK_POLICY = ON,
     DEFAULT_DATABASE = ShopKH;
GO

-- ២. បង្កើត Database User និង Custom Role នៅក្នុង ShopKH
USE ShopKH;
GO
CREATE USER AppShopReader FOR LOGIN AppShopReader;
CREATE ROLE role_ReportViewer;

-- ផ្តល់សិទ្ធិអានតែលើ View និងហៅ Stored Procedure ស្វែងរកប៉ុណ្ណោះ
GRANT SELECT  ON dbo.vw_OrderDetails  TO role_ReportViewer;
GRANT EXECUTE ON dbo.usp_SearchProducts TO role_ReportViewer;

-- បិទសិទ្ធិដាច់ខាតលើតារាងគណនីធនាគារ (DENY ឈ្នះ GRANT ជានិច្ច!)
DENY SELECT, INSERT, UPDATE, DELETE ON dbo.BankAccounts TO role_ReportViewer;

-- បញ្ចូល User ទៅក្នុង Role
ALTER ROLE role_ReportViewer ADD MEMBER AppShopReader;
GO

-- ដកសិទ្ធិវិញ (REVOKE)
-- REVOKE EXECUTE ON dbo.usp_SearchProducts FROM role_ReportViewer;`
              },
              {
                type: "callout",
                variant: "important",
                title: "ចងចាំ៖ DENY ឈ្នះ GRANT ជានិច្ច!",
                html: "<p>ប្រសិនបើ User ម្នាក់ទទួលបាន <code>GRANT SELECT</code> ពី Role A ប៉ុន្តែទទួលបាន <code>DENY SELECT</code> ពី Role B នោះលទ្ធផលចុងក្រោយគឺ User នោះ<strong>ត្រូវបានហាមឃាត់</strong> (លើកលែងតែសមាជិក <code>sysadmin</code> ឬ <code>db_owner</code>)។</p>"
              }
            ]
          },
          {
            id: "data-protection",
            heading: "២. ការការពារទិន្នន័យរសើប (Dynamic Data Masking & TDE)",
            blocks: [
              {
                type: "code",
                caption: "ប្រើ Dynamic Data Masking ដើម្បីលាក់លេខទូរស័ព្ទអតិថិជនពីបុគ្គលិកទូទៅ",
                lang: "T-SQL",
                code: `-- លាក់លេខទូរស័ព្ទ បង្ហាញតែ 3 ខ្ទង់ដើម និង 2 ខ្ទង់ចុង (ឧ. 012-XXX-01)
ALTER TABLE dbo.Customers
ALTER COLUMN Phone ADD MASKED WITH (FUNCTION = 'partial(3, "-XXX-", 2)');

-- សាកល្បងមើលលទ្ធផលក្នុងនាម User ធម្មតា (គ្មានសិទ្ធិ UNMASK)
-- EXECUTE AS USER = 'AppShopReader';
-- SELECT FullName, Phone FROM dbo.Customers;
-- REVERT;

-- ផ្តល់សិទ្ធិមើលទិន្នន័យពិតតែសម្រាប់អ្នកគ្រប់គ្រង
-- GRANT UNMASK TO ManagerUser;`
              },
              {
                type: "p",
                html: "បន្ថែមពីនេះ សម្រាប់ប្រព័ន្ធធនាគារ និងសុខាភិបាល SQL Server មាន <strong>TDE (Transparent Data Encryption)</strong> សម្រាប់ Encrypt ឯកសារ <code>.mdf</code>, <code>.ldf</code> និង <code>.bak</code> ទាំងមូលលើ Disk ដើម្បីការពារបើមានគេលួចឯកសារ Backup ទៅបើកលើម៉ាស៊ីនផ្សេង។"
              }
            ]
          }
        ],
        quiz: [
          {
            question: "តើពាក្យបញ្ជា REVOKE និង DENY ខុសគ្នាដូចម្តេច?",
            options: [
              "ដូចគ្នាទាំងស្រុង",
              "REVOKE ដកសិទ្ធិដែលធ្លាប់ផ្តល់/ហាមចេញវិញ ចំណែក DENY ហាមឃាត់ដាច់ខាត (ឈ្នះ GRANT ពី Role ផ្សេង)",
              "REVOKE លុប User ចោល ចំណែក DENY លុប Login ចោល",
              "DENY ប្រើបានតែលើ Table ប៉ុណ្ណោះ"
            ],
            answerIndex: 1,
            explanation: "REVOKE គ្រាន់តែលុបការកំណត់ GRANT ឬ DENY ចាស់ចេញ (User នៅអាចទទួល GRANT ពី Role ផ្សេងបាន) ខណៈ DENY ហាមឃាត់យ៉ាងដាច់ខាតលើស GRANT ទាំងអស់។"
          }
        ]
      },
      {
        id: "17-backup-restore-maintenance",
        number: 17,
        shortTitle: "Backup, Restore & Disaster Recovery",
        title: "មេរៀនទី ១៧៖ ការបម្រុងទុក និងស្តារទិន្នន័យ (Backup & Restore)",
        level: "កម្រិតខ្ពស់",
        duration: "២៥ នាទី",
        summary: "រៀន Recovery Models (SIMPLE/FULL), ប្រភេទ Backup ទាំង ៣ (Full, Differential, Log), Point-in-Time Restore (STOPAT) និងយុទ្ធសាស្ត្រ Backup 3-2-1។",
        objectives: [
          "ជ្រើសរើស Recovery Model (SIMPLE vs FULL) ឱ្យត្រូវនឹងតម្រូវការអាជីវកម្ម",
          "អនុវត្ត Full Backup, Differential Backup និង Transaction Log Backup ដោយ T-SQL",
          "ស្តារទិន្នន័យតាមលំដាប់ត្រឹមត្រូវ (NORECOVERY → RECOVERY) រួមទាំង Point-in-Time Restore",
          "រៀបចំផែនការ Backup ប្រចាំថ្ងៃ និងផ្ទៀងផ្ទាត់ឯកសារ Backup ដោយ RESTORE VERIFYONLY"
        ],
        sections: [
          {
            id: "recovery-models-and-types",
            heading: "១. Recovery Models និងប្រភេទ Backup ទាំង ៣",
            blocks: [
              {
                type: "table",
                caption: "ប្រៀបធៀប Recovery Models សំខាន់ៗ",
                headers: ["Recovery Model", "Transaction Log Backup", "Point-in-Time Restore", "សមស្របសម្រាប់"],
                rows: [
                  ["<strong>SIMPLE</strong>", "ទេ (SQL Server កាត់ Log ស្វ័យប្រវត្តិ)", "មិនបាន (ស្តារបានត្រឹមពេល Full/Diff ចុងក្រោយ)", "បរិស្ថាន Dev/Test ឬ DB ដែលមិនបារម្ភបាត់ទិន្នន័យចន្លោះថ្ងៃ"],
                  ["<strong>FULL</strong>", "<strong>ចាំបាច់ត្រូវធ្វើជាប្រចាំ!</strong> (បើមិនធ្វើ <code>.ldf</code> នឹងពេញ Disk)", "<strong>បានដល់វិនាទីជាក់លាក់!</strong>", "ប្រព័ន្ធ Production, POS, ធនាគារ, E-Commerce"]
                ]
              },
              {
                type: "ul",
                items: [
                  "<strong>Full Backup (<code>.bak</code>)៖</strong> ចម្លងទិន្នន័យទាំងអស់នៃ Database (ឧ. ធ្វើរៀងរាល់ថ្ងៃអាទិត្យ ឬរៀងរាល់យប់)។",
                  "<strong>Differential Backup (<code>.bak</code>)៖</strong> ចម្លងតែផ្នែកដែលផ្លាស់ប្តូរចាប់តាំងពី <em>Full Backup ចុងក្រោយ</em> (លឿន និងតូចជាង Full)។",
                  "<strong>Transaction Log Backup (<code>.trn</code>)៖</strong> ចម្លងកំណត់ត្រាប្រតិបត្តិការរៀងរាល់ ១៥–៣០ នាទីម្តង (ប្រើក្នុង <code>FULL</code> Recovery Model ដើម្បីអាចស្តារដល់នាទីមុនពេលមានកំហុស)។"
                ]
              }
            ]
          },
          {
            id: "backup-restore-scripts",
            heading: "២. T-SQL សម្រាប់ Backup និង Point-in-Time Restore",
            blocks: [
              {
                type: "code",
                caption: "ពាក្យបញ្ជា Full, Differential, Log Backup និងការផ្ទៀងផ្ទាត់ឯកសារ",
                lang: "T-SQL",
                code: `-- កំណត់ FULL Recovery Model សម្រាប់ Production
ALTER DATABASE ShopKH SET RECOVERY FULL;
GO

-- ១. Full Backup (ជាមួយ COMPRESSION និង CHECKSUM ការពារឯកសារខូច)
BACKUP DATABASE ShopKH
TO DISK = N'C:\SQLBackups\ShopKH_Full.bak'
WITH FORMAT, INIT, COMPRESSION, CHECKSUM, STATS = 10,
     NAME = N'ShopKH - Full Database Backup';

-- ២. Differential Backup (ពេលថ្ងៃ ឬយប់បន្ទាប់)
BACKUP DATABASE ShopKH
TO DISK = N'C:\SQLBackups\ShopKH_Diff.bak'
WITH DIFFERENTIAL, INIT, COMPRESSION, CHECKSUM, STATS = 10;

-- ៣. Transaction Log Backup (រៀងរាល់ 15 នាទីម្តង)
BACKUP LOG ShopKH
TO DISK = N'C:\SQLBackups\ShopKH_Log_1400.trn'
WITH INIT, COMPRESSION, CHECKSUM;

-- ៤. ផ្ទៀងផ្ទាត់ថាឯកសារ Backup មិនខូច (អាចអានបាន)
RESTORE VERIFYONLY
FROM DISK = N'C:\SQLBackups\ShopKH_Full.bak'
WITH CHECKSUM;`
              },
              {
                type: "code",
                caption: "លំដាប់ Restore ត្រឹមត្រូវ (Full → Diff → Log STOPAT មុនពេលមានអ្នកលុបតារាងច្រឡំ!)",
                lang: "T-SQL",
                code: `USE master;
GO

-- ជំហានទី ១៖ Restore Full Backup ដោយដាក់ NORECOVERY (ដើម្បីបន្ត Restore Diff/Log)
RESTORE DATABASE ShopKH_Restored
FROM DISK = N'C:\SQLBackups\ShopKH_Full.bak'
WITH NORECOVERY,
     MOVE N'ShopKH'     TO N'C:\SQLData\ShopKH_Restored.mdf',
     MOVE N'ShopKH_log' TO N'C:\SQLData\ShopKH_Restored_log.ldf';

-- ជំហានទី ២៖ Restore Differential Backup ចុងក្រោយ (នៅតែ NORECOVERY)
RESTORE DATABASE ShopKH_Restored
FROM DISK = N'C:\SQLBackups\ShopKH_Diff.bak'
WITH NORECOVERY;

-- ជំហានទី ៣៖ Restore Transaction Log រហូតដល់ម៉ោង 13:55 (៥ នាទីមុនពេលច្រឡំលុបទិន្នន័យ!)
RESTORE LOG ShopKH_Restored
FROM DISK = N'C:\SQLBackups\ShopKH_Log_1400.trn'
WITH RECOVERY,
     STOPAT = '2026-12-27T13:55:00';`
              },
              {
                type: "callout",
                variant: "warning",
                title: "ច្បាប់មាស 3-2-1 សម្រាប់ Backup",
                html: "<p><strong>Backup ដែលមិនធ្លាប់សាកល្បង Restore គឺដូចជាគ្មាន Backup!</strong> សូមអនុវត្តច្បាប់ <strong>3-2-1</strong>៖ រក្សាទុកច្បាប់ចម្លង <strong>៣</strong>, លើឧបករណ៍ផ្ទុក <strong>២</strong> ប្រភេទផ្សេងគ្នា, និងយ៉ាងតិច <strong>១</strong> ច្បាប់ទុកក្រៅទីតាំង (Off-site / Cloud Storage) ដើម្បីការពារភ្លើងឆេះ ឬ Ransomware។</p>"
              }
            ]
          }
        ],
        quiz: [
          {
            question: "ប្រសិនបើអ្នកកំណត់ Database ជា FULL Recovery Model ប៉ុន្តែមិនដែលរត់ BACKUP LOG សោះ តើនឹងមានបញ្ហាអ្វីកើតឡើង?",
            options: [
              "SQL Server នឹងលុប Database ចោល",
              "ឯកសារ Transaction Log (.ldf) នឹងរីកធំឡើងឥតឈប់ឈររហូតពេញ Disk",
              "Index ទាំងអស់នឹងឈប់ដំណើរការ",
              "គ្មានបញ្ហាអ្វីទេ"
            ],
            answerIndex: 1,
            explanation: "ក្នុង FULL Recovery Model ទិន្នន័យក្នុង Transaction Log មិនត្រូវបាន Truncate/Reuse ទេរហូតដល់មាន BACKUP LOG។ បើមិនធ្វើ Log Backup ឯកសារ .ldf នឹងរីកពេញថាសរឹង។"
          }
        ]
      }
    ]
  });
})();
