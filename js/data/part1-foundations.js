(function () {
  "use strict";
  window.SQL_COURSE_PARTS = window.SQL_COURSE_PARTS || [];

  window.SQL_COURSE_PARTS.push({
    id: "part-1",
    partNumber: "ផ្នែកទី ១",
    title: "មូលដ្ឋានគ្រឹះនៃ MS SQL Server",
    description: "ស្វែងយល់ពីប្រព័ន្ធមូលដ្ឋានទិន្នន័យ ស្ថាបត្យកម្ម SQL Server ការដំឡើងលើ Windows និង Docker/Docker Compose, SSMS និងប្រភេទទិន្នន័យរួមទាំងការគាំទ្រអក្សរខ្មែរ Unicode។",
    lessons: [
      {
        id: "01-intro-sql-server",
        number: 1,
        shortTitle: "សេចក្តីផ្តើមអំពី MS SQL Server",
        title: "មេរៀនទី ១៖ សេចក្តីផ្តើមអំពី Database និង MS SQL Server",
        level: "កម្រិតមូលដ្ឋាន",
        duration: "១៥ នាទី",
        summary: "យល់ដឹងអំពី RDBMS, ប្រវត្តិ និង Editions របស់ Microsoft SQL Server, ស្ថាបត្យកម្មខាងក្នុង និង System Databases ទាំង ៤។",
        objectives: [
          "យល់ច្បាស់ពីភាពខុសគ្នារវាង Database, DBMS និង RDBMS",
          "ជ្រើសរើស Microsoft SQL Server Edition ឱ្យសមស្របតាមការសិក្សា និងផលិតកម្ម (Production)",
          "ស្គាល់តួនាទីរបស់ System Databases ទាំង ៤ (master, model, msdb, tempdb)",
          "ស្គាល់ឧបករណ៍គ្រប់គ្រងសំខាន់ៗដូចជា SSMS, Azure Data Studio និង sqlcmd"
        ],
        sections: [
          {
            id: "what-is-rdbms",
            heading: "១. អ្វីទៅជា Database និង RDBMS?",
            blocks: [
              {
                type: "p",
                html: "<strong>Database (មូលដ្ឋានទិន្នន័យ)</strong> គឺជាបណ្តុំនៃទិន្នន័យដែលត្រូវបានរៀបចំទុកដាក់យ៉ាងមានរបៀបរៀបរយ ដើម្បីឱ្យងាយស្រួលក្នុងការរក្សាទុក ស្វែងរក កែប្រែ និងវិភាគ។ ឧទាហរណ៍៖ ទិន្នន័យអតិថិជន ទំនិញ វិក្កយបត្រលក់ និងគណនីធនាគារ។"
              },
              {
                type: "p",
                html: "<strong>RDBMS (Relational Database Management System)</strong> គឺជាកម្មវិធីគ្រប់គ្រងមូលដ្ឋានទិន្នន័យដែលរក្សាទុកទិន្នន័យជាទម្រង់ <strong>តារាង (Tables)</strong> មានជួរដេក (Rows/Records) និងជួរឈរ (Columns/Fields) ហើយតារាងទាំងនោះអាចភ្ជាប់ទំនាក់ទំនងគ្នាបានតាមរយៈ Keys។"
              },
              {
                type: "p",
                html: "<strong>Microsoft SQL Server</strong> គឺជា RDBMS កម្រិតសហគ្រាស (Enterprise-grade) ដែលអភិវឌ្ឍដោយក្រុមហ៊ុន Microsoft។ វាប្រើប្រាស់ភាសា <strong>T-SQL (Transact-SQL)</strong> ដែលជាកំណែពង្រីកបន្ថែមពីស្តង់ដារ SQL ដោយបន្ថែមអថេរ (Variables), លក្ខខណ្ឌ <code>IF/ELSE</code>, ការគ្រប់គ្រងកំហុស <code>TRY...CATCH</code> និង Stored Procedures។"
              }
            ]
          },
          {
            id: "sql-server-editions",
            heading: "២. ប្រភេទ (Editions) នៃ MS SQL Server",
            blocks: [
              {
                type: "p",
                html: "មុននឹងដំឡើង អ្នកគួរស្គាល់ Editions សំខាន់ៗរបស់ SQL Server ដើម្បីជ្រើសរើសឱ្យត្រូវនឹងតម្រូវការ និងថវិកា៖"
              },
              {
                type: "table",
                caption: "តារាងប្រៀបធៀប Editions សំខាន់ៗរបស់ Microsoft SQL Server",
                headers: ["Edition", "តម្លៃ", "ដែនកំណត់សំខាន់ៗ", "សមស្របសម្រាប់"],
                rows: [
                  ["<strong>Express</strong>", "ឥតគិតថ្លៃ (Free)", "ទំហំ DB អតិបរមា 10 GB, RAM 1.4 GB, CPU 4 cores", "កម្មវិធីតូចៗ ឬការសិក្សាដំបូង"],
                  ["<strong>Developer</strong>", "ឥតគិតថ្លៃ (Free)", "មានមុខងារពេញលេញដូច Enterprise ប៉ុន្តែហាមប្រើក្នុង Production", "ការសិក្សា អភិវឌ្ឍន៍ (Dev) និងសាកល្បង (Test)"],
                  ["<strong>Standard</strong>", "បង់ប្រាក់ (License)", "គាំទ្រ RAM ដល់ 128 GB, CPU 24 cores, មាន SQL Server Agent", "ក្រុមហ៊ុនខ្នាតតូច និងមធ្យម (Production)"],
                  ["<strong>Enterprise</strong>", "បង់ប្រាក់ខ្ពស់", "គ្មានដែនកំណត់ CPU/RAM, មាន Always On AG ពេញលេញ, Online Index", "ធនាគារ ទូរគមនាគមន៍ និងប្រព័ន្ធធំៗ"],
                  ["<strong>Azure SQL</strong>", "បង់តាមការប្រើ (Cloud)", "គ្រប់គ្រងដោយ Microsoft (PaaS), មិនបាច់ថែទាំ Hardware", "កម្មវិធី Cloud-native ទំនើប"]
                ]
              },
              {
                type: "callout",
                variant: "tip",
                title: "អនុសាសន៍សម្រាប់អ្នកសិក្សា",
                html: "<p>សូមជ្រើសរើសដំឡើង <strong>SQL Server Developer Edition</strong> ពីព្រោះវាឥតគិតថ្លៃ ១០០% និងមានមុខងារកម្រិតខ្ពស់ទាំងអស់ដូចជា SQL Server Agent, Partitioning និង TDE សម្រាប់អនុវត្តពេញលេញ។</p>"
              }
            ]
          },
          {
            id: "architecture-and-system-db",
            heading: "៣. ស្ថាបត្យកម្ម និង System Databases ទាំង ៤",
            blocks: [
              {
                type: "diagram",
                caption: "ដ្យាក្រាមសង្ខេបនៃដំណើរការសំណើ Query នៅក្នុង MS SQL Server",
                svg: `<svg viewBox="0 0 760 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ស្ថាបត្យកម្ម MS SQL Server">
                  <defs>
                    <marker id="arrow1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
                    </marker>
                  </defs>
                  <g fill="none" stroke="currentColor" stroke-width="1.6" style="color: var(--text-secondary)">
                    <rect x="16" y="48" width="146" height="114" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)"/>
                    <text x="89" y="84" text-anchor="middle" fill="var(--text-primary)" font-weight="700" font-size="14" stroke="none">Client Tools</text>
                    <text x="89" y="108" text-anchor="middle" fill="var(--text-secondary)" font-size="12" stroke="none">SSMS / App / API</text>
                    <text x="89" y="130" text-anchor="middle" fill="var(--accent)" font-size="11" font-weight="600" stroke="none">TDS Protocol (1433)</text>

                    <line x1="162" y1="105" x2="210" y2="105" marker-end="url(#arrow1)"/>

                    <rect x="214" y="24" width="230" height="162" rx="10" fill="var(--teal-soft)" stroke="var(--teal)"/>
                    <text x="329" y="52" text-anchor="middle" fill="var(--teal)" font-weight="700" font-size="14" stroke="none">Relational Engine</text>
                    <rect x="234" y="68" width="190" height="30" rx="6" fill="var(--bg-surface)" stroke="var(--border-subtle)"/>
                    <text x="329" y="88" text-anchor="middle" fill="var(--text-primary)" font-size="12" stroke="none">1. Command Parser</text>
                    <rect x="234" y="106" width="190" height="30" rx="6" fill="var(--bg-surface)" stroke="var(--border-subtle)"/>
                    <text x="329" y="126" text-anchor="middle" fill="var(--text-primary)" font-size="12" stroke="none">2. Query Optimizer</text>
                    <rect x="234" y="144" width="190" height="30" rx="6" fill="var(--bg-surface)" stroke="var(--border-subtle)"/>
                    <text x="329" y="164" text-anchor="middle" fill="var(--text-primary)" font-size="12" stroke="none">3. Query Executor</text>

                    <line x1="444" y1="105" x2="492" y2="105" marker-end="url(#arrow1)"/>

                    <rect x="496" y="24" width="248" height="162" rx="10" fill="var(--accent-soft)" stroke="var(--accent)"/>
                    <text x="620" y="52" text-anchor="middle" fill="var(--accent)" font-weight="700" font-size="14" stroke="none">Storage Engine</text>
                    <rect x="516" y="68" width="208" height="30" rx="6" fill="var(--bg-surface)" stroke="var(--border-subtle)"/>
                    <text x="620" y="88" text-anchor="middle" fill="var(--text-primary)" font-size="12" stroke="none">Buffer Pool (RAM Cache)</text>
                    <rect x="516" y="106" width="208" height="30" rx="6" fill="var(--bg-surface)" stroke="var(--border-subtle)"/>
                    <text x="620" y="126" text-anchor="middle" fill="var(--text-primary)" font-size="12" stroke="none">Transaction Manager (Lock)</text>
                    <rect x="516" y="144" width="208" height="30" rx="6" fill="var(--bg-surface)" stroke="var(--border-subtle)"/>
                    <text x="620" y="164" text-anchor="middle" fill="var(--text-primary)" font-size="12" stroke="none">Disk Files (.mdf / .ndf / .ldf)</text>
                  </g>
                </svg>`
              },
              {
                type: "p",
                html: "រាល់ពេលអ្នកដំឡើង SQL Server វាបង្កើត <strong>System Databases ៤</strong> ដោយស្វ័យប្រវត្តិ ដែលមិនគួរលុប ឬកែប្រែដោយមិនប្រុងប្រយ័ត្នឡើយ៖"
              },
              {
                type: "ul",
                items: [
                  "<code>master</code> — រក្សាទុកព័ត៌មានប្រព័ន្ធទាំងមូលរបស់ SQL Server ដូចជា Logins, Linked Servers, បញ្ជី Databases ទាំងអស់ និងការកំណត់ Server។ បើ <code>master</code> ខូច Server មិនអាចបើកបានទេ។",
                  "<code>model</code> — ជាគំរូដើម (Template)។ រាល់ពេលអ្នករត់ <code>CREATE DATABASE</code> ថ្មី SQL Server នឹងចម្លងរចនាសម្ព័ន្ធ និងការកំណត់ចេញពី <code>model</code>។",
                  "<code>msdb</code> — ប្រើដោយ <strong>SQL Server Agent</strong> សម្រាប់រក្សាទុកកាលវិភាគ Jobs, Alerts, Database Mail និងប្រវត្តិ Backup/Restore។",
                  "<code>tempdb</code> — ជាកន្លែងផ្ទុកបណ្តោះអាសន្នសម្រាប់ Temporary Tables (<code>#Temp</code>), ការតម្រៀបទិន្នន័យធំៗ (Sorting), Hash Joins និង Row Versioning។ វាត្រូវបានបង្កើតឡើងវិញជារៀងរាល់ពេល SQL Server ចាប់ផ្តើមឡើងវិញ (Restart)។"
                ]
              },
              {
                type: "p",
                html: "ចំពោះឯកសារផ្ទុកទិន្នន័យនៅលើថាសរឹង (Disk) Database នីមួយៗមានឯកសារសំខាន់ ២ ប្រភេទ៖ <strong><code>.mdf</code></strong> (Primary Data File ផ្ទុកទិន្នន័យ និងរចនាសម្ព័ន្ធតារាង) និង <strong><code>.ldf</code></strong> (Transaction Log File កត់ត្រារាល់ការផ្លាស់ប្តូរសម្រាប់ Recovery និង Rollback)។"
              }
            ]
          },
          {
            id: "client-tools",
            heading: "៤. ឧបករណ៍សម្រាប់ធ្វើការជាមួយ SQL Server",
            blocks: [
              {
                type: "ul",
                items: [
                  "<strong>SSMS (SQL Server Management Studio)</strong> — ឧបករណ៍ផ្លូវការឥតគិតថ្លៃរបស់ Microsoft លើ Windows មានមុខងារពេញលេញបំផុត (Object Explorer, Execution Plan, Activity Monitor, Backup/Restore Wizard)។",
                  "<strong>Azure Data Studio / VS Code (mssql extension)</strong> — ឧបករណ៍ស្រាល ប្រើបានទាំង Windows, macOS និង Linux សមស្របសម្រាប់អ្នកសរសេរកូដ និង Docker។",
                  "<strong>sqlcmd</strong> — ឧបករណ៍ Command-line សម្រាប់រត់ Script ស្វ័យប្រវត្តិ (Automation & CI/CD)។"
                ]
              }
            ]
          }
        ],
        quiz: [
          {
            question: "តើ SQL Server Edition ណាមួយដែលឥតគិតថ្លៃ និងមានមុខងារពេញលេញដូច Enterprise Edition សម្រាប់ការសិក្សា និងអភិវឌ្ឍន៍?",
            options: [
              "SQL Server Express Edition",
              "SQL Server Developer Edition",
              "SQL Server Standard Edition",
              "SQL Server Web Edition"
            ],
            answerIndex: 1,
            explanation: "SQL Server Developer Edition ឥតគិតថ្លៃ និងមានមុខងារទាំងអស់ដូច Enterprise Edition ប៉ុន្តែអនុញ្ញាតឱ្យប្រើតែក្នុងការសិក្សា អភិវឌ្ឍន៍ និងសាកល្បងប៉ុណ្ណោះ (មិនមែន Production)។"
          },
          {
            question: "តើ System Database ណាមួយដែលត្រូវបានបង្កើតឡើងវិញរាល់ពេល SQL Server ធ្វើការ Restart?",
            options: ["master", "model", "msdb", "tempdb"],
            answerIndex: 3,
            explanation: "tempdb ប្រើសម្រាប់ផ្ទុកទិន្នន័យបណ្តោះអាសន្នដូចជា #Temp Tables និងការតម្រៀបទិន្នន័យ ដូច្នេះវាត្រូវបានបង្កើតថ្មីឡើងវិញរាល់ពេលចាប់ផ្តើម Service SQL Server។"
          }
        ]
      },
      {
        id: "02-setup-and-sample-db",
        number: 2,
        shortTitle: "ការដំឡើង និងបង្កើត DB គំរូ ShopKH",
        title: "មេរៀនទី ២៖ ការដំឡើង ការតភ្ជាប់ និងការបង្កើត Database គំរូ ShopKH",
        level: "កម្រិតមូលដ្ឋាន",
        duration: "២០ នាទី",
        summary: "របៀបដំឡើង SQL Server និង SSMS, ការតភ្ជាប់ប្រព័ន្ធ Authentication, ពាក្យបញ្ជាត្រួតពិនិត្យដំបូង និង Script បង្កើត Database គំរូ ShopKH សម្រាប់អនុវត្តពេញវគ្គសិក្សា។",
        objectives: [
          "យល់ពីដំណើរការដំឡើង SQL Server Developer/Express និង SSMS (ឬ Docker)",
          "បែងចែកភាពខុសគ្នារវាង Windows Authentication និង SQL Server Authentication",
          "រត់ពាក្យបញ្ជាត្រួតពិនិត្យព័ត៌មាន Server ដំបូងក្នុង SSMS",
          "បង្កើត Database គំរូ ShopKH ដែលមានទិន្នន័យខ្មែរសម្រាប់អនុវត្តមេរៀនបន្តបន្ទាប់"
        ],
        sections: [
          {
            id: "install-and-auth",
            heading: "១. ការដំឡើង និងរបៀបតភ្ជាប់ (Authentication Modes)",
            blocks: [
              {
                type: "ol",
                items: [
                  "ទាញយក <strong>SQL Server Developer Edition</strong> ពីគេហទំព័រផ្លូវការ Microsoft រួចជ្រើសរើស <em>Basic</em> ឬ <em>Custom</em> ដើម្បីដំឡើង Database Engine។",
                  "ទាញយក និងដំឡើង <strong>SSMS (SQL Server Management Studio)</strong>។ (បើប្រើ macOS ឬ Linux អ្នកអាចរត់ SQL Server តាមរយៈ Docker Container ហើយភ្ជាប់ដោយ VS Code mssql extension)។",
                  "បើក SSMS → ត្រង់ <strong>Server name</strong> វាយ <code>localhost</code> ឬ <code>.</code> (សម្រាប់ Default Instance) ឬ <code>localhost\\SQLEXPRESS</code> (សម្រាប់ Express Instance)។"
                ]
              },
              {
                type: "table",
                caption: "ប្រៀបធៀបរបៀបផ្ទៀងផ្ទាត់អត្តសញ្ញាណ (Authentication Modes)",
                headers: ["Authentication Mode", "របៀបចូលប្រើ", "ចំណុចខ្លាំង"],
                rows: [
                  ["<strong>Windows Authentication</strong>", "ប្រើគណនី Windows/Active Directory ដែលកំពុង Login ស្រាប់", "មានសុវត្ថិភាពខ្ពស់បំផុត (Microsoft ណែនាំ) មិនបាច់ផ្ញើ Password តាម Network"],
                  ["<strong>SQL Server Authentication</strong>", "ប្រើ Username និង Password ដែលបង្កើតផ្ទាល់ក្នុង SQL Server (ឧ. <code>sa</code>)", "ងាយស្រួលសម្រាប់កម្មវិធីលើ Linux/Web Server ឬបណ្តាញគ្មាន Active Directory"]
                ]
              },
              {
                type: "callout",
                variant: "warning",
                title: "សុវត្ថិភាពគណនី sa",
                html: "<p>គណនី <code>sa</code> (System Administrator) មានសិទ្ធិពេញលេញលើ Server ទាំងមូល។ ក្នុងបរិស្ថានការងារពិត កុំប្រើគណនី <code>sa</code> នៅក្នុង Connection String របស់កម្មវិធីឱ្យសោះ ហើយត្រូវកំណត់ពាក្យសម្ងាត់រឹងមាំជានិច្ច។</p>"
              }
            ]
          },
          {
            id: "first-queries",
            heading: "២. ពាក្យបញ្ជា T-SQL ដំបូងសម្រាប់ពិនិត្យប្រព័ន្ធ",
            blocks: [
              {
                type: "p",
                html: "នៅក្នុង SSMS សូមចុច <strong>New Query</strong> (ឬ <kbd lang=\"en\">Ctrl+N</kbd>) រួចសាកល្បងរត់ពាក្យបញ្ជាខាងក្រោម ដោយចុច <kbd lang=\"en\">F5</kbd> ឬប៊ូតុង <strong>Execute</strong>៖"
              },
              {
                type: "code",
                caption: "ត្រួតពិនិត្យកំណែ SQL Server ឈ្មោះម៉ាស៊ីន និងម៉ោងប្រព័ន្ធ",
                lang: "T-SQL",
                code: `-- ពិនិត្យព័ត៌មានកំណែ និងប្រព័ន្ធប្រតិបត្តិការ
SELECT
    @@VERSION          AS ServerVersion,
    @@SERVERNAME       AS ServerName,
    DB_NAME()          AS CurrentDatabase,
    SUSER_SNAME()      AS CurrentLogin,
    SYSDATETIME()      AS CurrentDateTime;

-- មើលបញ្ជី Databases ទាំងអស់ដែលមានក្នុង Server
SELECT database_id, name, state_desc, create_date
FROM sys.databases
ORDER BY database_id;`
              },
              {
                type: "p",
                html: "សម្គាល់៖ នៅក្នុង T-SQL យើងប្រើសញ្ញា <code>--</code> សម្រាប់ Comment មួយបន្ទាត់ និង <code>/* ... */</code> សម្រាប់ Comment ច្រើនបន្ទាត់។ ពាក្យគន្លឹះ <code>GO</code> មិនមែនជាពាក្យបញ្ជា SQL ទេ ប៉ុន្តែជា Batch Separator ដែលប្រាប់ SSMS/sqlcmd ឱ្យផ្ញើកូដមួយដុំទៅកាន់ Server។"
              }
            ]
          },
          {
            id: "sample-database-shopkh",
            heading: "៣. បង្កើត Database គំរូ ShopKH សម្រាប់អនុវត្តពេញវគ្គសិក្សា",
            blocks: [
              {
                type: "p",
                html: "ដើម្បីឱ្យអ្នកអាចសាកល្បងកូដគ្រប់មេរៀនបានភ្លាមៗ សូមចម្លង Script ខាងក្រោមទៅរត់ក្នុង SSMS ដើម្បីបង្កើត Database <code>ShopKH</code> (ប្រព័ន្ធហាងលក់ទំនិញអេឡិចត្រូនិកនៅកម្ពុជា)៖"
              },
              {
                type: "code",
                caption: "Script បង្កើត Database គំរូ ShopKH ជាមួយទិន្នន័យអក្សរខ្មែរ Unicode",
                lang: "T-SQL",
                code: `-- ១. បង្កើត Database ថ្មីឈ្មោះ ShopKH
IF DB_ID(N'ShopKH') IS NULL
BEGIN
    CREATE DATABASE ShopKH;
END;
GO

USE ShopKH;
GO

-- ២. តារាងប្រភេទទំនិញ (Categories)
CREATE TABLE dbo.Categories (
    CategoryID   INT IDENTITY(1,1) PRIMARY KEY,
    CategoryName NVARCHAR(100) NOT NULL UNIQUE
);

-- ៣. តារាងទំនិញ (Products)
CREATE TABLE dbo.Products (
    ProductID   INT IDENTITY(1,1) PRIMARY KEY,
    ProductName NVARCHAR(150) NOT NULL,
    CategoryID  INT NOT NULL FOREIGN KEY REFERENCES dbo.Categories(CategoryID),
    UnitPrice   DECIMAL(10,2) NOT NULL CHECK (UnitPrice >= 0),
    StockQty    INT NOT NULL DEFAULT 0 CHECK (StockQty >= 0),
    IsActive    BIT NOT NULL DEFAULT 1
);

-- ៤. តារាងអតិថិជន (Customers)
CREATE TABLE dbo.Customers (
    CustomerID INT IDENTITY(1,1) PRIMARY KEY,
    FullName   NVARCHAR(120) NOT NULL,
    Phone      VARCHAR(20) NOT NULL UNIQUE,
    City       NVARCHAR(60) NOT NULL DEFAULT N'ភ្នំពេញ',
    CreatedAt  DATETIME2 NOT NULL DEFAULT SYSDATETIME()
);

-- ៥. តារាងការបញ្ជាទិញ (Orders) និងលម្អិតទំនិញ (OrderItems)
CREATE TABLE dbo.Orders (
    OrderID     INT IDENTITY(1,1) PRIMARY KEY,
    CustomerID  INT NOT NULL FOREIGN KEY REFERENCES dbo.Customers(CustomerID),
    OrderDate   DATETIME2 NOT NULL DEFAULT SYSDATETIME(),
    Status      NVARCHAR(30) NOT NULL DEFAULT N'បានបង់ប្រាក់',
    TotalAmount DECIMAL(12,2) NOT NULL DEFAULT 0
);

CREATE TABLE dbo.OrderItems (
    OrderItemID INT IDENTITY(1,1) PRIMARY KEY,
    OrderID     INT NOT NULL FOREIGN KEY REFERENCES dbo.Orders(OrderID),
    ProductID   INT NOT NULL FOREIGN KEY REFERENCES dbo.Products(ProductID),
    Quantity    INT NOT NULL CHECK (Quantity > 0),
    UnitPrice   DECIMAL(10,2) NOT NULL CHECK (UnitPrice >= 0)
);

-- ៦. បញ្ចូលទិន្នន័យគំរូ (សម្គាល់ការប្រើ Prefix N'...' សម្រាប់អក្សរខ្មែរ)
INSERT INTO dbo.Categories (CategoryName)
VALUES (N'កុំព្យូទ័រយួរដៃ'), (N'ទូរស័ព្ទដៃ'), (N'គ្រឿងបន្ថែម');

INSERT INTO dbo.Products (ProductName, CategoryID, UnitPrice, StockQty)
VALUES
    (N'កុំព្យូទ័រ ThinkPad X1', 1, 1250.00, 12),
    (N'កុំព្យូទ័រ MacBook Air M3', 1, 1180.00, 8),
    (N'ទូរស័ព្ទ Galaxy S24', 2, 850.00, 20),
    (N'ទូរស័ព្ទ iPhone 15', 2, 920.00, 15),
    (N'ក្តារចុច Mechanical ខ្មែរ-អង់គ្លេស', 3, 65.00, 45),
    (N'កណ្តុរឥតខ្សែ Wireless Mouse', 3, 25.00, 60);

INSERT INTO dbo.Customers (FullName, Phone, City)
VALUES
    (N'សុខ ដារ៉ា', '012-888-101', N'ភ្នំពេញ'),
    (N'ចាន់ ស្រីនាង', '015-777-202', N'សៀមរាប'),
    (N'លី វិសាល', '092-666-303', N'បាត់ដំបង'),
    (N'គឹម សុភា', '010-555-404', N'ភ្នំពេញ');

INSERT INTO dbo.Orders (CustomerID, OrderDate, Status, TotalAmount)
VALUES
    (1, '2026-01-10 09:30:00', N'បានបង់ប្រាក់', 1315.00),
    (2, '2026-01-15 14:20:00', N'បានបង់ប្រាក់', 875.00),
    (1, '2026-02-02 11:00:00', N'កំពុងដឹកជញ្ជូន', 920.00);

INSERT INTO dbo.OrderItems (OrderID, ProductID, Quantity, UnitPrice)
VALUES
    (1, 1, 1, 1250.00),
    (1, 5, 1, 65.00),
    (2, 3, 1, 850.00),
    (2, 6, 1, 25.00),
    (3, 4, 1, 920.00);
GO`
              }
            ]
          }
        ],
        quiz: [
          {
            question: "តើពាក្យគន្លឹះ GO នៅក្នុង SSMS មានតួនាទីអ្វី?",
            options: [
              "បញ្ចប់ Transaction ដោយស្វ័យប្រវត្តិ",
              "ជា Batch Separator បំបែកកូដជាដុំៗដើម្បីផ្ញើទៅ SQL Server",
              "លុបតារាងដែលមានស្រាប់",
              "ចាប់ផ្តើម Stored Procedure"
            ],
            answerIndex: 1,
            explanation: "GO គឺជា Batch Separator ដែលប្រើដោយឧបករណ៍ Client ដូចជា SSMS និង sqlcmd ដើម្បីកំណត់ចុងបញ្ចប់នៃកូដ T-SQL មួយដុំ (Batch)។"
          }
        ]
      },
      {
        id: "03-docker-sql-server",
        number: 3,
        shortTitle: "ដំឡើង MS SQL Server ជាមួយ Docker",
        title: "មេរៀនទី ៣៖ ការដំឡើង និងដំណើរការ MS SQL Server ជាមួយ Docker & Docker Compose",
        level: "កម្រិតមូលដ្ឋាន",
        duration: "២៥ នាទី",
        summary: "រៀនដំណើរការ Microsoft SQL Server 2022 លើ Docker ក្នុងរយៈពេលប៉ុន្មានវិនាទី ប្រើបានទាំង Windows, macOS (រួមទាំង Apple Silicon) និង Linux ជាមួយ Persistent Volumes, Docker Compose, sqlcmd និង Backup/Restore។",
        objectives: [
          "យល់ពីអត្ថប្រយោជន៍ និងរចនាសម្ព័ន្ធ SQL Server Container (Port Mapping & Persistent Volume)",
          "ដំណើរការ SQL Server 2022 Container ដោយពាក្យបញ្ជា docker run និងការកំណត់ Environment Variables",
          "រៀបចំ docker-compose.yml សម្រាប់គម្រោងក្រុមការងារ រួមមាន Healthcheck និងម៉ោងកម្ពុជា (Asia/Phnom_Penh)",
          "ចូលប្រើ sqlcmd ក្នុង Container, ចម្លងឯកសារ .sql/.bak ដោយ docker cp និងដោះស្រាយបញ្ហាញឹកញាប់"
        ],
        sections: [
          {
            id: "why-docker-sql",
            heading: "១. ហេតុអ្វីអ្នកអភិវឌ្ឍន៍និយមប្រើ Docker សម្រាប់ MS SQL Server?",
            blocks: [
              {
                type: "p",
                html: "ការដំឡើង MS SQL Server ផ្ទាល់លើ Windows អាចចំណាយពេលយូរ ធ្ងន់ម៉ាស៊ីន និងមិនអាចដំឡើងផ្ទាល់លើ macOS បានឡើយ។ <strong>Docker</strong> ដោះស្រាយបញ្ហាទាំងអស់នេះដោយដំណើរការ SQL Server នៅក្នុង <strong>Container</strong> ដាច់ដោយឡែកមួយ ដែលអាចបើក បិទ ឬលុបចោលបានយ៉ាងស្អាតដោយមិនប៉ះពាល់ប្រព័ន្ធប្រតិបត្តិការដើម។"
              },
              {
                type: "diagram",
                caption: "ស្ថាបត្យកម្ម MS SQL Server ក្នុង Docker Container (Port 1433 & Persistent Volume)",
                svg: `<svg viewBox="0 0 760 215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ដ្យាក្រាម MS SQL Server ក្នុង Docker">
                  <defs>
                    <marker id="arrowDocker" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
                    </marker>
                  </defs>
                  <g fill="none" stroke="currentColor" stroke-width="1.6" style="color: var(--text-secondary)">
                    <!-- Host Client -->
                    <rect x="16" y="45" width="168" height="122" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)"/>
                    <text x="100" y="78" text-anchor="middle" fill="var(--text-primary)" font-weight="700" font-size="13.5" stroke="none">Host Machine</text>
                    <text x="100" y="102" text-anchor="middle" fill="var(--text-secondary)" font-size="12" stroke="none">SSMS / VS Code / App</text>
                    <text x="100" y="126" text-anchor="middle" fill="var(--accent)" font-size="12" font-weight="700" stroke="none">localhost,1433</text>
                    <text x="100" y="148" text-anchor="middle" fill="var(--text-muted)" font-size="11" stroke="none">User: sa</text>

                    <line x1="184" y1="106" x2="236" y2="106" marker-end="url(#arrowDocker)"/>
                    <text x="210" y="92" text-anchor="middle" fill="var(--text-muted)" font-size="10" stroke="none">1433:1433</text>

                    <!-- Docker Container -->
                    <rect x="240" y="20" width="266" height="172" rx="12" fill="var(--teal-soft)" stroke="var(--teal)"/>
                    <text x="373" y="46" text-anchor="middle" fill="var(--teal)" font-weight="700" font-size="14" stroke="none">Docker Container (sqlserver-kh)</text>
                    <rect x="260" y="62" width="226" height="34" rx="6" fill="var(--bg-surface)" stroke="var(--border-subtle)"/>
                    <text x="373" y="84" text-anchor="middle" fill="var(--text-primary)" font-size="12" stroke="none">mcr.microsoft.com/mssql/server:2022</text>
                    <rect x="260" y="104" width="226" height="32" rx="6" fill="var(--bg-surface)" stroke="var(--border-subtle)"/>
                    <text x="373" y="124" text-anchor="middle" fill="var(--text-primary)" font-size="12" stroke="none">SQL Server Engine (Port 1433)</text>
                    <rect x="260" y="144" width="226" height="32" rx="6" fill="var(--bg-surface)" stroke="var(--border-subtle)"/>
                    <text x="373" y="164" text-anchor="middle" fill="var(--text-secondary)" font-size="11.5" stroke="none">Data Path: /var/opt/mssql</text>

                    <line x1="506" y1="106" x2="554" y2="106" marker-end="url(#arrowDocker)"/>

                    <!-- Persistent Volume -->
                    <rect x="558" y="45" width="186" height="122" rx="10" fill="var(--accent-soft)" stroke="var(--accent)"/>
                    <text x="651" y="78" text-anchor="middle" fill="var(--accent)" font-weight="700" font-size="13.5" stroke="none">Docker Volume</text>
                    <text x="651" y="102" text-anchor="middle" fill="var(--text-primary)" font-size="12" font-weight="600" stroke="none">sqlkh_data</text>
                    <text x="651" y="124" text-anchor="middle" fill="var(--text-secondary)" font-size="11.5" stroke="none">រក្សាទុក .mdf / .ldf អចិន្ត្រៃយ៍</text>
                    <text x="651" y="146" text-anchor="middle" fill="var(--text-muted)" font-size="11" stroke="none">ទោះលុប Container ក៏មិនបាត់ DB!</text>
                  </g>
                </svg>`
              },
              {
                type: "ul",
                items: [
                  "<strong>ប្រើបានគ្រប់ប្រព័ន្ធប្រតិបត្តិការ៖</strong> Windows, macOS (Intel &amp; Apple Silicon M1–M4) និង Linux។",
                  "<strong>បើកដំណើរការត្រឹម ១០ វិនាទី៖</strong> មិនបាច់ចុច Next ច្រើនដំណាក់កាលដូច Installer ឡើយ។",
                  "<strong>ដាក់ច្រើន Version លើម៉ាស៊ីនតែមួយ៖</strong> ឧ. SQL Server 2019 លើ Port <code>1433</code> និង SQL Server 2022 លើ Port <code>1434</code>។",
                  "<strong>បរិស្ថានដូចគ្នា ១០០% ក្នុងក្រុមការងារ៖</strong> ប្រើឯកសារ <code>docker-compose.yml</code> តែមួយ សមាជិកគ្រប់គ្នាទទួលបាន Database ដូចគ្នា។"
                ]
              }
            ]
          },
          {
            id: "docker-run-quickstart",
            heading: "២. ដំណើរការ SQL Server 2022 ភ្លាមៗដោយ docker run",
            blocks: [
              {
                type: "p",
                html: "ដំបូងសូមដំឡើង <strong>Docker Desktop</strong> (លើ Windows/macOS) ឬ <strong>Docker Engine</strong> (លើ Linux) ដោយធានាថា Docker មាន RAM យ៉ាងតិច <strong>2 GB</strong>។ បន្ទាប់មកបើក Terminal រួចរត់ពាក្យបញ្ជាខាងក្រោម៖"
              },
              {
                type: "code",
                caption: "ទាញយក Image និងបង្កើត SQL Server 2022 Container ជាមួយ Named Volume",
                lang: "Bash",
                code: `# ១. ទាញយក Microsoft SQL Server 2022 Official Image
docker pull mcr.microsoft.com/mssql/server:2022-latest

# ២. បង្កើត និងដំណើរការ Container ដោយភ្ជាប់ Volume ការពារកុំឱ្យបាត់ទិន្នន័យ
docker run -d \\
  --name sqlserver-kh \\
  -e "ACCEPT_EULA=Y" \\
  -e "MSSQL_SA_PASSWORD=KhmerSql@2026Strong!" \\
  -e "MSSQL_PID=Developer" \\
  -e "TZ=Asia/Phnom_Penh" \\
  -p 1433:1433 \\
  -v sqlkh_data:/var/opt/mssql \\
  --restart unless-stopped \\
  mcr.microsoft.com/mssql/server:2022-latest

# ៣. ពិនិត្យស្ថានភាព Container និង Logs
docker ps
docker logs -f sqlserver-kh`
              },
              {
                type: "table",
                caption: "ការពន្យល់ Environment Variables និង Flags សំខាន់ៗ",
                headers: ["ជម្រើស (Flag / Env)", "តម្លៃឧទាហរណ៍", "អត្ថន័យ"],
                rows: [
                  ["<code>ACCEPT_EULA</code>", "<code>Y</code>", "យល់ព្រមលក្ខខណ្ឌប្រើប្រាស់ Microsoft (ចាំបាច់ត្រូវដាក់)"],
                  ["<code>MSSQL_SA_PASSWORD</code>", "<code>KhmerSql@2026Strong!</code>", "ពាក្យសម្ងាត់គណនី <code>sa</code> (យ៉ាងតិច 8 តួ មានអក្សរធំ តូច លេខ និងនិមិត្តសញ្ញា)"],
                  ["<code>MSSQL_PID</code>", "<code>Developer</code> ឬ <code>Express</code>", "ជ្រើសរើស Edition (Developer ឥតគិតថ្លៃ និងមានមុខងារពេញលេញ)"],
                  ["<code>TZ</code>", "<code>Asia/Phnom_Penh</code>", "កំណត់ម៉ោងប្រព័ន្ធឱ្យត្រូវនឹងម៉ោងកម្ពុជា (UTC+7)"],
                  ["<code>-p 1433:1433</code>", "HostPort:ContainerPort", "ភ្ជាប់ Port 1433 ម៉ាស៊ីនយើងទៅកាន់ Port 1433 ក្នុង Container"],
                  ["<code>-v sqlkh_data:/var/opt/mssql</code>", "Named Volume", "រក្សាទុកឯកសារ <code>.mdf/.ldf</code> ក្រៅ Container ដើម្បីកុំឱ្យបាត់ពេល Upgrade"]
                ]
              },
              {
                type: "callout",
                variant: "warning",
                title: "សំខាន់សម្រាប់អ្នកប្រើ macOS Apple Silicon (M1 / M2 / M3 / M4)",
                html: "<p>Image <code>mssql/server:2022-latest</code> ត្រូវបានបង្កើតសម្រាប់ <code>linux/amd64</code>។ នៅលើ Mac Apple Silicon សូមបើកជម្រើស <strong>Use Rosetta for x86_64/amd64 emulation</strong> នៅក្នុង Docker Desktop Settings (ឬប្រើ OrbStack) ហើយបន្ថែម <code>--platform linux/amd64</code> នៅក្នុងពាក្យបញ្ជា <code>docker run</code> ឬ <code>platform: linux/amd64</code> ក្នុង <code>docker-compose.yml</code>។</p>"
              }
            ]
          },
          {
            id: "docker-compose-setup",
            heading: "៣. ការរៀបចំបែបវិជ្ជាជីវៈដោយ Docker Compose",
            blocks: [
              {
                type: "p",
                html: "ជំនួសឱ្យការចងចាំពាក្យបញ្ជា <code>docker run</code> វែងៗ ក្នុងគម្រោងការងារពិតយើងបង្កើតឯកសារ <code>docker-compose.yml</code> និង <code>.env</code> ដើម្បីបើកបិទដោយពាក្យបញ្ជាតែមួយម៉ាត់ <code>docker compose up -d</code>៖"
              },
              {
                type: "code",
                caption: "ឯកសារ docker-compose.yml ពេញលេញជាមួយ Volumes, Backup Mount និង Healthcheck",
                lang: "YAML",
                code: `services:
  mssql:
    image: mcr.microsoft.com/mssql/server:2022-latest
    container_name: sqlserver-kh
    platform: linux/amd64   # ជួយឱ្យរត់បានរលូនលើ Mac Apple Silicon (M1-M4)
    restart: unless-stopped
    ports:
      - "1433:1433"
    environment:
      ACCEPT_EULA: "Y"
      MSSQL_PID: "Developer"
      MSSQL_SA_PASSWORD: "\${MSSQL_SA_PASSWORD:-KhmerSql@2026Strong!}"
      MSSQL_AGENT_ENABLED: "true"   # បើក SQL Server Agent សម្រាប់ Scheduled Jobs
      TZ: "Asia/Phnom_Penh"
    volumes:
      - sqlkh_data:/var/opt/mssql
      - ./backups:/var/opt/mssql/backup   # ភ្ជាប់ Folder backups ពីម៉ាស៊ីនផ្ទាល់
      - ./scripts:/scripts                # ដាក់ឯកសារ .sql សម្រាប់រត់ Init
    healthcheck:
      test: ["CMD-SHELL", "/opt/mssql-tools18/bin/sqlcmd -S localhost -U sa -P \\"$$MSSQL_SA_PASSWORD\\" -C -Q 'SELECT 1' || exit 1"]
      interval: 15s
      timeout: 5s
      retries: 5
      start_period: 20s

volumes:
  sqlkh_data:`
              },
              {
                type: "code",
                caption: "ពាក្យបញ្ជាគ្រប់គ្រងប្រចាំថ្ងៃជាមួយ Docker Compose",
                lang: "Bash",
                code: `# ចាប់ផ្តើម SQL Server នៅផ្ទៃខាងក្រោយ (Detached mode)
docker compose up -d

# មើលស្ថានភាព (រួមទាំង Healthcheck status: healthy)
docker compose ps

# បញ្ឈប់ Container (ទិន្នន័យក្នុង Volume នៅរក្សាដដែល)
docker compose stop

# បញ្ឈប់ និងលុប Container (រក្សាទិន្នន័យ Volume ដដែល)
docker compose down

# ប្រយ័ត្ន! បន្ថែម -v នឹងលុបទាំង Volume (បាត់ Database ទាំងអស់!)
# docker compose down -v`
              }
            ]
          },
          {
            id: "docker-sqlcmd-backup",
            heading: "៤. ការប្រើ sqlcmd, រត់ Script និង Backup/Restore ក្នុង Docker",
            blocks: [
              {
                type: "p",
                html: "បន្ទាប់ពី Container មានស្ថានភាព <code>healthy</code> អ្នកអាចតភ្ជាប់ពី <strong>SSMS / VS Code / Azure Data Studio</strong> ដោយប្រើ Server: <code>localhost,1433</code>, Login: <code>sa</code>, Password: <code>KhmerSql@2026Strong!</code> (និងធីក <strong>Trust Server Certificate</strong>) ឬរត់ <code>sqlcmd</code> ផ្ទាល់ក្នុង Container៖"
              },
              {
                type: "code",
                caption: "រត់ Query, រត់ឯកសារ .sql និង Backup/Restore តាមរយៈ Docker CLI",
                lang: "Bash",
                code: `# ១. ចូលប្រើ Interactive sqlcmd ក្នុង Container (សម្គាល់ -C សម្រាប់ Trust Certificate)
docker exec -it sqlserver-kh /opt/mssql-tools18/bin/sqlcmd \\
  -S localhost -U sa -P "KhmerSql@2026Strong!" -C

# ២. រត់ឯកសារ Script បង្កើត Database ShopKH ពីម៉ាស៊ីនយើងចូល Container
docker cp ./shopkh-init.sql sqlserver-kh:/tmp/shopkh-init.sql
docker exec -it sqlserver-kh /opt/mssql-tools18/bin/sqlcmd \\
  -S localhost -U sa -P "KhmerSql@2026Strong!" -C -i /tmp/shopkh-init.sql

# ៣. ធ្វើ Backup Database ShopKH ទៅកាន់ Folder ./backups លើម៉ាស៊ីនយើង
docker exec -it sqlserver-kh /opt/mssql-tools18/bin/sqlcmd \\
  -S localhost -U sa -P "KhmerSql@2026Strong!" -C \\
  -Q "BACKUP DATABASE [ShopKH] TO DISK = N'/var/opt/mssql/backup/ShopKH.bak' WITH INIT, COMPRESSION, STATS = 10"`
              },
              {
                type: "callout",
                variant: "tip",
                title: "ដោះស្រាយបញ្ហា ៣ ដែលជួបញឹកញាប់បំផុតពេលរត់ SQL Server លើ Docker",
                html: "<p><strong>១. Container បិទខ្លួនឯងភ្លាមៗ (Exited 1)៖</strong> ពិនិត្យ <code>docker logs sqlserver-kh</code> — ភាគច្រើនមកពី Password មិនគ្រប់លក្ខខណ្ឌរឹងមាំ ឬ RAM របស់ Docker តិចជាង 2 GB។<br><strong>២. Error Port 1433 already allocated៖</strong> មាន SQL Server ផ្សេងកំពុងប្រើ Port 1433 ហើយ → ប្តូរទៅ <code>-p 1434:1433</code> រួចតភ្ជាប់តាម <code>localhost,1434</code>។<br><strong>៣. Error SSL Certificate chain was issued by an authority that is not trusted៖</strong> នៅក្នុង <code>sqlcmd</code> ត្រូវដាក់ Flag <code>-C</code> ឬនៅក្នុង Connection String ដាក់ <code>TrustServerCertificate=True</code>។</p>"
              }
            ]
          }
        ],
        quiz: [
          {
            question: "ហេតុអ្វីបានជាការភ្ជាប់ Docker Volume (-v sqlkh_data:/var/opt/mssql) មានសារៈសំខាន់ខ្លាំងសម្រាប់ SQL Server Container?",
            options: [
              "ដើម្បីបង្កើនល្បឿន Internet ពេលទាញ Image",
              "ដើម្បីរក្សាទុកឯកសារ Database (.mdf/.ldf) អចិន្ត្រៃយ៍នៅខាងក្រៅ Container កុំឱ្យបាត់ទិន្នន័យពេលលុប ឬបង្កើត Container ឡើងវិញ",
              "ដើម្បីប្តូរ Port ពី 1433 ទៅ 8080",
              "ដើម្បីបិទការផ្ទៀងផ្ទាត់ពាក្យសម្ងាត់ sa"
            ],
            answerIndex: 1,
            explanation: "ទិន្នន័យក្នុង Container ជាទិន្នន័យបណ្តោះអាសន្ន។ ការភ្ជាប់ Named Volume ទៅ /var/opt/mssql ធានាថាឯកសារ Database និង Logs នៅតែរក្សាទុកពេញលេញ ទោះបីអ្នក Upgrade ឬលុប Container ចោលក៏ដោយ។"
          },
          {
            question: "ពេលប្រើ /opt/mssql-tools18/bin/sqlcmd ក្នុង SQL Server 2022 Container តើ Flag ណាមួយជួយជៀសវាងកំហុស Self-signed SSL Certificate?",
            options: ["-F", "-C", "-X", "-Z"],
            answerIndex: 1,
            explanation: "sqlcmd v18 បើក Encryption ជាលំនាំដើម។ ការបន្ថែម Flag -C (Trust Server Certificate) អនុញ្ញាតឱ្យតភ្ជាប់ទៅ SQL Server Container ក្នុងបរិស្ថាន Dev/Local បានភ្លាមៗ។"
          }
        ]
      },
      {
        id: "04-data-types-unicode",
        number: 4,
        shortTitle: "ប្រភេទទិន្នន័យ និងអក្សរខ្មែរ Unicode",
        title: "មេរៀនទី ៤៖ ប្រភេទទិន្នន័យ (Data Types) និងការគាំទ្រអក្សរខ្មែរ Unicode",
        level: "កម្រិតមូលដ្ឋាន",
        duration: "២០ នាទី",
        summary: "ស្គាល់ប្រភេទទិន្នន័យសំខាន់ៗទាំងអស់ក្នុង SQL Server និងដំណោះស្រាយត្រឹមត្រូវដើម្បីរក្សាទុកអក្សរខ្មែរកុំឱ្យចេញសញ្ញាសួរ (???)។",
        objectives: [
          "ជ្រើសរើសប្រភេទលេខគត់ និងលេខទសភាគឱ្យត្រឹមត្រូវ (DECIMAL vs FLOAT)",
          "យល់ច្បាស់ពីភាពខុសគ្នារវាង VARCHAR និង NVARCHAR សម្រាប់ភាសាខ្មែរ",
          "ដឹងពីមូលហេតុដែលត្រូវសរសេរ Prefix N'...' គ្រប់ពេលបញ្ចូលអក្សរខ្មែរ",
          "ជ្រើសរើសប្រភេទកាលបរិច្ឆេទទំនើប (DATE, DATETIME2, DATETIMEOFFSET)"
        ],
        sections: [
          {
            id: "numeric-types",
            heading: "១. ប្រភេទទិន្នន័យលេខ (Numeric Data Types)",
            blocks: [
              {
                type: "p",
                html: "ការជ្រើសរើសប្រភេទទិន្នន័យលេខឱ្យសមស្របជួយសន្សំសំចៃទំហំ Disk, RAM និងធ្វើឱ្យ Index រត់លឿនជាងមុន៖"
              },
              {
                type: "table",
                caption: "ប្រភេទទិន្នន័យលេខសំខាន់ៗក្នុង MS SQL Server",
                headers: ["Data Type", "ទំហំ Storage", "ជួរតម្លៃ (Range)", "ឧទាហរណ៍ការប្រើប្រាស់"],
                rows: [
                  ["<code>BIT</code>", "1 bit (1 byte/8 cols)", "0, 1, ឬ NULL", "IsActive, IsPaid (ពិត/មិនពិត)"],
                  ["<code>TINYINT</code>", "1 byte", "0 ដល់ 255", "អាយុ, លេខលំដាប់ខែ (1–12)"],
                  ["<code>SMALLINT</code>", "2 bytes", "-32,768 ដល់ 32,767", "ចំនួនស្តុកតូច, ឆ្នាំ"],
                  ["<code>INT</code>", "4 bytes", "-2.14 ពាន់លាន ដល់ +2.14 ពាន់លាន", "CustomerID, OrderID ទូទៅ"],
                  ["<code>BIGINT</code>", "8 bytes", "±9.22 × 10¹⁸", "TransactionID ធនាគារ ឬ Logs ធំៗ"],
                  ["<code>DECIMAL(p,s)</code>", "5–17 bytes", "ច្បាស់លាស់ ១០០% (p=លេខសរុប, s=ក្រោយក្បៀស)", "តម្លៃលុយ ឧ. <code>DECIMAL(12,2)</code>"],
                  ["<code>FLOAT</code>", "4 ឬ 8 bytes", "តម្លៃប្រហាក់ប្រហែល (Floating point)", "ការគណនាវិទ្យាសាស្ត្រ (<strong>កុំប្រើសម្រាប់លុយ!</strong>)"]
                ]
              },
              {
                type: "callout",
                variant: "important",
                title: "ហាមប្រើ FLOAT សម្រាប់ប្រាក់ ឬតម្លៃទំនិញ!",
                html: "<p><code>FLOAT</code> រក្សាទុកលេខជាទម្រង់ប្រហាក់ប្រហែល (Binary Floating Point) ដែលអាចបង្កកំហុសលេខសេស (ឧ. <code>0.1 + 0.2 = 0.30000000000000004</code>)។ សម្រាប់តម្លៃទំនិញ ប្រាក់ខែ ឬគណនេយ្យ ត្រូវប្រើ <strong><code>DECIMAL(18,2)</code></strong> ឬ <code>DECIMAL(18,4)</code> ជានិច្ច។</p>"
              }
            ]
          },
          {
            id: "khmer-unicode-strings",
            heading: "២. ប្រភេទអក្សរ និងការរក្សាទុកភាសាខ្មែរ (VARCHAR vs NVARCHAR)",
            blocks: [
              {
                type: "p",
                html: "បញ្ហាដែលអ្នកសិក្សា SQL Server នៅកម្ពុជាជួបប្រទះញឹកញាប់បំផុត គឺបញ្ចូលអក្សរខ្មែរហើយចេញជាសញ្ញាសួរ <strong><code>???????</code></strong>។ មូលហេតុគឺបណ្តាលមកពីកំហុស ២ យ៉ាង៖"
              },
              {
                type: "ol",
                items: [
                  "ប្រើប្រភេទ Column ជា <code>VARCHAR</code> ជំនួសឱ្យ <strong><code>NVARCHAR</code></strong> (ឬមិនបានប្រើ UTF-8 Collation)។",
                  "ភ្លេចដាក់អក្សរ <strong><code>N</code></strong> នៅពីមុខ String អក្សរខ្មែរ (ឧ. សរសេរ <code>'ភ្នំពេញ'</code> ជំនួសឱ្យ <code>N'ភ្នំពេញ'</code>)។"
                ]
              },
              {
                type: "table",
                caption: "ប្រៀបធៀប CHAR, VARCHAR, NCHAR និង NVARCHAR",
                headers: ["Data Type", "ប្រវែង", "Unicode (ខ្មែរ)", "កំណត់ចំណាំ"],
                rows: [
                  ["<code>CHAR(n)</code>", "ថេរ (Fixed)", "ទេ (1 byte/តួ)", "ល្អសម្រាប់កូដប្រវែងថេរ ដូចជា <code>'KH'</code>, <code>'USD'</code>"],
                  ["<code>VARCHAR(n)</code>", "បត់បែន (Variable)", "ទេ (លើកលែង UTF-8 Collation)", "ល្អសម្រាប់ Email, លេខទូរស័ព្ទ, SKU ភាសាអង់គ្លេស"],
                  ["<code>NCHAR(n)</code>", "ថេរ (Fixed)", "បាទ/ចាស (2 bytes/តួ)", "អក្សរ Unicode ប្រវែងថេរ"],
                  ["<code>NVARCHAR(n)</code>", "បត់បែន (Variable)", "<strong>បាទ/ចាស (ណែនាំសម្រាប់ខ្មែរ!)</strong>", "ឈ្មោះមនុស្ស អាសយដ្ឋាន ឈ្មោះទំនិញជាភាសាខ្មែរ (<code>NVARCHAR(MAX)</code> ផ្ទុកដល់ 2GB)"]
                ]
              },
              {
                type: "code",
                caption: "ឧទាហរណ៍បង្ហាញភាពខុសគ្នារវាងការមាន និងគ្មាន Prefix N'...' សម្រាប់អក្សរខ្មែរ",
                lang: "T-SQL",
                code: `-- ខុស៖ គ្មាន N នៅពីមុខ -> SQL Server បំប្លែងជា non-Unicode ហើយចេញ ???
SELECT 'សួស្តីកម្ពុជា' AS WrongKhmer;

-- ត្រូវ៖ មាន Prefix N'...' -> រក្សាទុក និងបង្ហាញអក្សរខ្មែរបាន ១០០%
SELECT N'សួស្តីកម្ពុជា' AS CorrectKhmer;

-- ឧទាហរណ៍បង្កើតតារាងត្រឹមត្រូវសម្រាប់ទិន្នន័យខ្មែរ
DECLARE @Demo TABLE (
    Code     CHAR(3),          -- ឧ. 'KHM'
    Phone    VARCHAR(20),      -- លេខទូរស័ព្ទមិនត្រូវការ Unicode
    FullName NVARCHAR(100)     -- ឈ្មោះខ្មែរ ត្រូវតែប្រើ NVARCHAR
);

INSERT INTO @Demo (Code, Phone, FullName)
VALUES ('KHM', '012-345-678', N'ពេជ្រ សំណាង');

SELECT * FROM @Demo;`
              }
            ]
          },
          {
            id: "date-and-other-types",
            heading: "៣. ប្រភេទកាលបរិច្ឆេទ និងប្រភេទពិសេសផ្សេងៗ",
            blocks: [
              {
                type: "table",
                caption: "ប្រភេទកាលបរិច្ឆេទ និងប្រភេទទិន្នន័យពិសេស",
                headers: ["Data Type", "ទម្រង់ឧទាហរណ៍", "អនុសាសន៍"],
                rows: [
                  ["<code>DATE</code>", "<code>2026-12-27</code>", "ប្រើសម្រាប់ថ្ងៃខែឆ្នាំកំណើត ថ្ងៃចេញវិក្កយបត្រ (3 bytes)"],
                  ["<code>TIME(0)</code>", "<code>14:30:00</code>", "ប្រើសម្រាប់ម៉ោងបើក-បិទហាង ឬម៉ោងវត្តមាន"],
                  ["<code>DATETIME2(0)</code>", "<code>2026-12-27 14:30:00</code>", "<strong>ណែនាំជំនួស DATETIME ចាស់</strong> (ត្រឹមត្រូវជាង និងតូចជាង)"],
                  ["<code>DATETIMEOFFSET</code>", "<code>2026-12-27 14:30:00 +07:00</code>", "ល្អបំផុតសម្រាប់កម្មវិធីប្រើច្រើន Time Zone (កម្ពុជា UTC+07:00)"],
                  ["<code>UNIQUEIDENTIFIER</code>", "<code>6F9619FF-8B86-D011-B42D-00C04FC964FF</code>", "GUID 16 bytes បង្កើតដោយ <code>NEWID()</code> ឬ <code>NEWSEQUENTIALID()</code>"]
                ]
              }
            ]
          }
        ],
        quiz: [
          {
            question: "ហេតុអ្វីបានជាទិន្នន័យអក្សរខ្មែរពេល INSERT ចូលតារាងបង្ហាញជាសញ្ញាសួរ '?????'?",
            options: [
              "ដោយសារ SQL Server មិនគាំទ្រភាសាខ្មែរ",
              "ដោយសារ Column ប្រើ VARCHAR ឬភ្លេចដាក់ Prefix N ពីមុខ String (N'...')",
              "ដោយសារប្រើ DECIMAL ជំនួស INT",
              "ដោយសារមិនបានប្រើ PRIMARY KEY"
            ],
            answerIndex: 1,
            explanation: "ដើម្បីរក្សាទុកអក្សរខ្មែរឱ្យត្រឹមត្រូវ ត្រូវប្រើ NVARCHAR/NCHAR សម្រាប់ Column និងដាក់អក្សរ N ពីមុខតម្លៃអក្សរ (ឧ. N'ភ្នំពេញ') ជានិច្ច។"
          },
          {
            question: "តើប្រភេទទិន្នន័យណាមួយដែលត្រឹមត្រូវបំផុតសម្រាប់រក្សាទុកតម្លៃទំនិញ និងគណនេយ្យ?",
            options: ["FLOAT", "REAL", "DECIMAL(12,2)", "VARCHAR(20)"],
            answerIndex: 2,
            explanation: "DECIMAL(12,2) រក្សាទុកតម្លៃលេខទសភាគបានជាក់លាក់ ១០០% គ្មានកំហុសបង្គត់ដូច FLOAT ឬ REAL ឡើយ។"
          }
        ]
      }
    ]
  });
})();
