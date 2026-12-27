(function () {
  "use strict";
  window.SQL_COURSE_PARTS = window.SQL_COURSE_PARTS || [];

  window.SQL_COURSE_PARTS.push({
    id: "part-2",
    partNumber: "ផ្នែកទី ២",
    title: "ការបង្កើតរចនាសម្ព័ន្ធ និងការគ្រប់គ្រងទិន្នន័យ (DDL & DML)",
    description: "រៀនបង្កើត Database, Schema, Table, ការដាក់លក្ខខណ្ឌ Constraints, Normalization (1NF–3NF) និងការបញ្ចូល កែប្រែ លុបទិន្នន័យ។",
    lessons: [
      {
        id: "04-ddl-databases-tables",
        number: 4,
        shortTitle: "ការគ្រប់គ្រង Database និង Table (DDL)",
        title: "មេរៀនទី ៤៖ ការគ្រប់គ្រង Database និង Table (DDL)",
        level: "កម្រិតមូលដ្ឋាន",
        duration: "២០ នាទី",
        summary: "យល់ពីក្រុមពាក្យបញ្ជា SQL ទាំង ៥, ការប្រើ CREATE/ALTER/DROP សម្រាប់ Database, Schema និង Table ព្រមទាំងភាពខុសគ្នារវាង DELETE, TRUNCATE និង DROP។",
        objectives: [
          "បែងចែកក្រុមពាក្យបញ្ជា DDL, DML, DQL, DCL និង TCL",
          "បង្កើត និងគ្រប់គ្រង Database, Schema និង Table ដោយ T-SQL",
          "ប្រើ IDENTITY(1,1) សម្រាប់បង្កើនលេខ ID ដោយស្វ័យប្រវត្តិ",
          "ដឹងច្បាស់ពីភាពខុសគ្នារវាង DELETE, TRUNCATE និង DROP"
        ],
        sections: [
          {
            id: "sql-sublanguages",
            heading: "១. ក្រុមពាក្យបញ្ជាទាំង ៥ នៃភាសា SQL",
            blocks: [
              {
                type: "table",
                caption: "ចំណាត់ថ្នាក់ក្រុមពាក្យបញ្ជា SQL",
                headers: ["ក្រុម", "ពាក្យពេញ", "តួនាទី", "ពាក្យបញ្ជាសំខាន់ៗ"],
                rows: [
                  ["<strong>DDL</strong>", "Data Definition Language", "បង្កើត កែប្រែ និងលុបរចនាសម្ព័ន្ធ Database/Table", "<code>CREATE</code>, <code>ALTER</code>, <code>DROP</code>, <code>TRUNCATE</code>"],
                  ["<strong>DML</strong>", "Data Manipulation Language", "បញ្ចូល កែប្រែ និងលុបទិន្នន័យក្នុងតារាង", "<code>INSERT</code>, <code>UPDATE</code>, <code>DELETE</code>, <code>MERGE</code>"],
                  ["<strong>DQL</strong>", "Data Query Language", "ទាញយក និងវិភាគទិន្នន័យ", "<code>SELECT</code>"],
                  ["<strong>DCL</strong>", "Data Control Language", "គ្រប់គ្រងសិទ្ធិអ្នកប្រើប្រាស់", "<code>GRANT</code>, <code>REVOKE</code>, <code>DENY</code>"],
                  ["<strong>TCL</strong>", "Transaction Control Language", "គ្រប់គ្រងប្រតិបត្តិការទិន្នន័យ", "<code>BEGIN TRAN</code>, <code>COMMIT</code>, <code>ROLLBACK</code>"]
                ]
              }
            ]
          },
          {
            id: "create-alter-table",
            heading: "២. ការបង្កើត Schema និងការគ្រប់គ្រង Table",
            blocks: [
              {
                type: "p",
                html: "<strong>Schema</strong> ប្រៀបដូចជា Folder សម្រាប់ចងក្រុមតារាងនៅក្នុង Database តែមួយ (លំនាំដើមគឺ <code>dbo</code>)។ ឧទាហរណ៍ យើងអាចបង្កើត Schema <code>hr</code> សម្រាប់ធនធានមនុស្ស និង <code>sales</code> សម្រាប់ផ្នែកលក់។"
              },
              {
                type: "code",
                caption: "បង្កើត Schema, បង្កើត Table, កែប្រែ Column និងលុប Table",
                lang: "T-SQL",
                code: `USE ShopKH;
GO

-- បង្កើត Schema ថ្មីឈ្មោះ hr (បើមិនទាន់មាន)
IF NOT EXISTS (SELECT 1 FROM sys.schemas WHERE name = N'hr')
    EXEC(N'CREATE SCHEMA hr');
GO

-- បង្កើតតារាងបុគ្គលិកនៅក្នុង Schema hr
CREATE TABLE hr.Employees (
    EmployeeID INT IDENTITY(1,1) NOT NULL, -- កើនលេខស្វ័យប្រវត្តិ 1, 2, 3...
    FullName   NVARCHAR(120) NOT NULL,
    Position   NVARCHAR(80)  NOT NULL,
    Salary     DECIMAL(10,2) NOT NULL,
    HireDate   DATE NOT NULL DEFAULT CAST(GETDATE() AS DATE),
    CONSTRAINT PK_hr_Employees PRIMARY KEY (EmployeeID)
);

-- បន្ថែម Column ថ្មីចូលតារាងដែលមានស្រាប់
ALTER TABLE hr.Employees
ADD Email VARCHAR(120) NULL,
    Phone VARCHAR(20)  NULL;

-- កែប្រែប្រភេទ ឬទំហំ Column
ALTER TABLE hr.Employees
ALTER COLUMN Position NVARCHAR(120) NOT NULL;

-- លុប Column មួយចេញ
ALTER TABLE hr.Employees
DROP COLUMN Email;

-- លុបតារាងទាំងមូល (ប្រើ IF EXISTS ដើម្បីការពារ Error)
DROP TABLE IF EXISTS hr.OldTempEmployees;`
              }
            ]
          },
          {
            id: "delete-truncate-drop",
            heading: "៣. ភាពខុសគ្នារវាង DELETE, TRUNCATE និង DROP",
            blocks: [
              {
                type: "p",
                html: "នេះជាសំណួរសម្ភាសន៍ការងារពេញនិយមបំផុត និងជាចំណុចដែលអ្នកគ្រប់គ្រង Database ត្រូវចងចាំច្បាស់លាស់៖"
              },
              {
                type: "table",
                caption: "ប្រៀបធៀប DELETE vs TRUNCATE vs DROP",
                headers: ["លក្ខណៈ", "DELETE", "TRUNCATE", "DROP"],
                rows: [
                  ["ក្រុមពាក្យបញ្ជា", "DML", "DDL", "DDL"],
                  ["អាចប្រើ <code>WHERE</code> បានទេ?", "បាន (លុបតាមលក្ខខណ្ឌ)", "មិនបាន (លុបគ្រប់ជួរទាំងអស់)", "មិនបាន (លុបទាំងតារាង)"],
                  ["Reset លេខ <code>IDENTITY</code>?", "ទេ (បន្តពីលេខចាស់)", "បាទ/ចាស (ចាប់ផ្តើមពី 1 វិញ)", "តារាងត្រូវបានលុបបាត់"],
                  ["ដំណើរការ Trigger?", "បាទ/ចាស (Fire DELETE Trigger)", "ទេ (មិន Fire Trigger)", "ទេ"],
                  ["ល្បឿន & Transaction Log", "យឺតជាង (កត់ត្រាម្តងមួយជួរ)", "លឿនខ្លាំង (កត់ត្រាត្រឹម Deallocate Pages)", "លឿនខ្លាំង"],
                  ["អាច <code>ROLLBACK</code> ក្នុង Transaction?", "បាន", "បាន (នៅក្នុង MS SQL Server!)", "បាន (ក្នុង SQL Server Transaction)"]
                ]
              },
              {
                type: "callout",
                variant: "note",
                title: "ចំណុចពិសេសរបស់ MS SQL Server",
                html: "<p>ខុសពី MySQL/Oracle នៅក្នុង Microsoft SQL Server ទាំង <code>TRUNCATE TABLE</code> និង <code>DROP TABLE</code> សុទ្ធតែអាចធ្វើ <code>ROLLBACK</code> បានប្រសិនបើវាត្រូវបានរត់នៅក្នុង <code>BEGIN TRANSACTION ... ROLLBACK</code>!</p>"
              }
            ]
          }
        ],
        quiz: [
          {
            question: "ប្រសិនបើអ្នកចង់លុបទិន្នន័យទាំងអស់ក្នុងតារាងឱ្យលឿនបំផុត ហើយ Reset លេខ IDENTITY ឱ្យចាប់ផ្តើមពី 1 ឡើងវិញ ដោយរក្សារចនាសម្ព័ន្ធតារាងទុកដដែល តើត្រូវប្រើពាក្យបញ្ជាអ្វី?",
            options: ["DELETE FROM TableName", "TRUNCATE TABLE TableName", "DROP TABLE TableName", "ALTER TABLE TableName"],
            answerIndex: 1,
            explanation: "TRUNCATE TABLE លុបទិន្នន័យទាំងអស់យ៉ាងលឿន រក្សារចនាសម្ព័ន្ធតារាងទុកដដែល និង Reset តម្លៃ IDENTITY ត្រឡប់ទៅ Seed ដើមវិញ។"
          }
        ]
      },
      {
        id: "05-constraints-normalization",
        number: 5,
        shortTitle: "Constraints, Keys និង Normalization",
        title: "មេរៀនទី ៥៖ លក្ខខណ្ឌតឹងរ៉ឹងលើទិន្នន័យ (Constraints) និង Normalization",
        level: "កម្រិតមូលដ្ឋាន",
        duration: "២៥ នាទី",
        summary: "ធានាភាពត្រឹមត្រូវនៃទិន្នន័យ (Data Integrity) ដោយប្រើ Primary Key, Foreign Key, Unique, Check, Default និងរៀនរចនាតារាងតាមស្តង់ដារ 1NF, 2NF, 3NF។",
        objectives: [
          "កំណត់ Primary Key, Foreign Key, Unique, Check, Default និង Not Null",
          "យល់ពី Referential Integrity និងជម្រើស ON DELETE CASCADE / SET NULL",
          "យល់ពីទំនាក់ទំនង 1:1, 1:N និង M:N រវាងតារាង",
          "អនុវត្តគោលការណ៍ Normalization (1NF, 2NF, 3NF) ដើម្បីជៀសវាងទិន្នន័យស្ទួន"
        ],
        sections: [
          {
            id: "six-constraints",
            heading: "១. ប្រភេទ Constraints ទាំង ៦ ក្នុង SQL Server",
            blocks: [
              {
                type: "p",
                html: "<strong>Constraints</strong> គឺជាច្បាប់ការពារភាពត្រឹមត្រូវនៃទិន្នន័យ (Data Integrity) ដែល Database Engine ត្រួតពិនិត្យដោយស្វ័យប្រវត្តិរាល់ពេលមាន <code>INSERT</code> ឬ <code>UPDATE</code>៖"
              },
              {
                type: "ul",
                items: [
                  "<code>NOT NULL</code> — ហាមទុកតម្លៃទទេ (<code>NULL</code>)។",
                  "<code>PRIMARY KEY</code> — កំណត់អត្តសញ្ញាណតែមួយគត់ក្នុងមួយជួរ (មិនស្ទួន និងមិនអាច <code>NULL</code>)។ ក្នុងមួយតារាងមានបានតែមួយ Primary Key (ប៉ុន្តែអាចផ្សំច្រើន Column ហៅថា Composite Key)។",
                  "<code>FOREIGN KEY</code> — ភ្ជាប់ទៅកាន់ Primary Key ឬ Unique Key នៃតារាងមេ ដើម្បីការពារកុំឱ្យមានទិន្នន័យកំព្រា (Orphan Records)។",
                  "<code>UNIQUE</code> — ធានាថាតម្លៃក្នុង Column មិនស្ទួនគ្នា (ឧ. លេខទូរស័ព្ទ អ៊ីមែល អត្តសញ្ញាណប័ណ្ណ)។",
                  "<code>CHECK</code> — ផ្ទៀងផ្ទាត់លក្ខខណ្ឌតម្លៃ (ឧ. <code>Price >= 0</code> ឬ <code>Age BETWEEN 18 AND 65</code>)។",
                  "<code>DEFAULT</code> — ផ្តល់តម្លៃលំនាំដើមដោយស្វ័យប្រវត្តិ បើអ្នកប្រើមិនបានបញ្ចូល។"
                ]
              },
              {
                type: "code",
                caption: "ការបង្កើតតារាងដោយដាក់ឈ្មោះ Constraints ច្បាស់លាស់ (Best Practice)",
                lang: "T-SQL",
                code: `CREATE TABLE dbo.Invoices (
    InvoiceID     INT IDENTITY(1,1) NOT NULL,
    InvoiceNo     VARCHAR(30)   NOT NULL,
    CustomerID    INT           NOT NULL,
    DiscountPct   DECIMAL(5,2)  NOT NULL CONSTRAINT DF_Invoices_Discount DEFAULT (0),
    NetTotal      DECIMAL(12,2) NOT NULL,
    IssuedDate    DATETIME2(0)  NOT NULL CONSTRAINT DF_Invoices_Date DEFAULT (SYSDATETIME()),

    CONSTRAINT PK_Invoices PRIMARY KEY (InvoiceID),
    CONSTRAINT UQ_Invoices_InvoiceNo UNIQUE (InvoiceNo),
    CONSTRAINT CK_Invoices_Discount CHECK (DiscountPct >= 0 AND DiscountPct <= 100),
    CONSTRAINT CK_Invoices_NetTotal CHECK (NetTotal >= 0),
    CONSTRAINT FK_Invoices_Customers FOREIGN KEY (CustomerID)
        REFERENCES dbo.Customers(CustomerID)
        ON DELETE NO ACTION    -- ការពារមិនឱ្យលុបអតិថិជនដែលមានវិក្កយបត្រ
        ON UPDATE NO ACTION
);`
              }
            ]
          },
          {
            id: "erd-relationships",
            heading: "២. ទំនាក់ទំនងរវាងតារាង (Relationships & ERD)",
            blocks: [
              {
                type: "diagram",
                caption: "ដ្យាក្រាម ERD នៃ Database គំរូ ShopKH (ទំនាក់ទំនង 1:N និង M:N តាមរយៈ OrderItems)",
                svg: `<svg viewBox="0 0 760 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ដ្យាក្រាម ERD នៃ ShopKH">
                  <g fill="none" stroke="currentColor" stroke-width="1.5" style="color: var(--text-secondary)">
                    <!-- Customers -->
                    <rect x="16" y="24" width="160" height="118" rx="8" fill="var(--bg-surface)" stroke="var(--teal)"/>
                    <rect x="16" y="24" width="160" height="30" rx="8" fill="var(--teal-soft)" stroke="var(--teal)"/>
                    <text x="96" y="44" text-anchor="middle" fill="var(--teal)" font-weight="700" font-size="13" stroke="none">Customers</text>
                    <text x="28" y="74" fill="var(--accent)" font-size="12" font-weight="700" stroke="none">PK CustomerID</text>
                    <text x="28" y="96" fill="var(--text-primary)" font-size="12" stroke="none">FullName</text>
                    <text x="28" y="116" fill="var(--text-primary)" font-size="12" stroke="none">Phone, City</text>

                    <!-- Orders -->
                    <rect x="218" y="24" width="160" height="118" rx="8" fill="var(--bg-surface)" stroke="var(--accent)"/>
                    <rect x="218" y="24" width="160" height="30" rx="8" fill="var(--accent-soft)" stroke="var(--accent)"/>
                    <text x="298" y="44" text-anchor="middle" fill="var(--accent)" font-weight="700" font-size="13" stroke="none">Orders</text>
                    <text x="230" y="74" fill="var(--accent)" font-size="12" font-weight="700" stroke="none">PK OrderID</text>
                    <text x="230" y="96" fill="var(--teal)" font-size="12" font-weight="600" stroke="none">FK CustomerID</text>
                    <text x="230" y="116" fill="var(--text-primary)" font-size="12" stroke="none">OrderDate, Total</text>

                    <!-- OrderItems -->
                    <rect x="420" y="24" width="150" height="118" rx="8" fill="var(--bg-surface)" stroke="var(--amber)"/>
                    <rect x="420" y="24" width="150" height="30" rx="8" fill="var(--amber-soft)" stroke="var(--amber)"/>
                    <text x="495" y="44" text-anchor="middle" fill="var(--amber)" font-weight="700" font-size="13" stroke="none">OrderItems</text>
                    <text x="432" y="74" fill="var(--accent)" font-size="12" font-weight="700" stroke="none">PK OrderItemID</text>
                    <text x="432" y="96" fill="var(--teal)" font-size="12" font-weight="600" stroke="none">FK OrderID, ProductID</text>
                    <text x="432" y="116" fill="var(--text-primary)" font-size="12" stroke="none">Quantity, UnitPrice</text>

                    <!-- Products -->
                    <rect x="606" y="24" width="138" height="118" rx="8" fill="var(--bg-surface)" stroke="var(--teal)"/>
                    <rect x="606" y="24" width="138" height="30" rx="8" fill="var(--teal-soft)" stroke="var(--teal)"/>
                    <text x="675" y="44" text-anchor="middle" fill="var(--teal)" font-weight="700" font-size="13" stroke="none">Products</text>
                    <text x="618" y="74" fill="var(--accent)" font-size="12" font-weight="700" stroke="none">PK ProductID</text>
                    <text x="618" y="96" fill="var(--teal)" font-size="12" font-weight="600" stroke="none">FK CategoryID</text>
                    <text x="618" y="116" fill="var(--text-primary)" font-size="12" stroke="none">ProductName, Price</text>

                    <!-- Lines -->
                    <line x1="176" y1="84" x2="218" y2="84"/>
                    <text x="197" y="76" text-anchor="middle" fill="var(--text-muted)" font-size="11" font-weight="700" stroke="none">1 : N</text>

                    <line x1="378" y1="84" x2="420" y2="84"/>
                    <text x="399" y="76" text-anchor="middle" fill="var(--text-muted)" font-size="11" font-weight="700" stroke="none">1 : N</text>

                    <line x1="570" y1="84" x2="606" y2="84"/>
                    <text x="588" y="76" text-anchor="middle" fill="var(--text-muted)" font-size="11" font-weight="700" stroke="none">N : 1</text>

                    <!-- Categories below Products -->
                    <rect x="576" y="170" width="168" height="48" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)"/>
                    <text x="660" y="191" text-anchor="middle" fill="var(--text-primary)" font-weight="700" font-size="12" stroke="none">Categories</text>
                    <text x="660" y="209" text-anchor="middle" fill="var(--text-muted)" font-size="11" stroke="none">PK CategoryID | CategoryName</text>
                    <line x1="675" y1="142" x2="675" y2="170"/>
                    <text x="696" y="160" fill="var(--text-muted)" font-size="11" font-weight="700" stroke="none">N : 1</text>
                  </g>
                </svg>`
              },
              {
                type: "ul",
                items: [
                  "<strong>One-to-One (1:1)</strong> — ជួរមួយក្នុងតារាង A ត្រូវនឹងជួរមួយក្នុងតារាង B (ឧ. បុគ្គលិក ↔ ព័ត៌មានលិខិតឆ្លងដែន)។",
                  "<strong>One-to-Many (1:N)</strong> — ពេញនិយមបំផុត។ អតិថិជន ១ នាក់ អាចមានការបញ្ជាទិញ (<code>Orders</code>) ច្រើន។ ត្រូវដាក់ Foreign Key នៅខាង <em>Many</em>។",
                  "<strong>Many-to-Many (M:N)</strong> — វិក្កយបត្រ ១ អាចមានទំនិញច្រើន ហើយទំនិញ ១ អាចនៅក្នុងវិក្កយបត្រច្រើន។ ត្រូវបង្កើតតារាងកណ្តាល (Junction Table) គឺ <code>OrderItems</code>។"
                ]
              }
            ]
          },
          {
            id: "normalization",
            heading: "៣. គោលការណ៍ Normalization (1NF, 2NF, 3NF)",
            blocks: [
              {
                type: "p",
                html: "<strong>Normalization</strong> គឺជាវិធីសាស្ត្ររៀបចំតារាងដើម្បីកាត់បន្ថយទិន្នន័យស្ទួន (Redundancy) និងការពារកំហុសពេលកែប្រែ (Update/Delete Anomalies)៖"
              },
              {
                type: "ol",
                items: [
                  "<strong>1NF (First Normal Form)</strong> — គ្រប់ Cell ត្រូវមានតម្លៃតែមួយគត់ (Atomic) មិនដាក់លេខទូរស័ព្ទ ២ ខ្សែក្នុង Cell តែមួយដូច <code>'012111, 015222'</code> ទេ និងត្រូវមាន Primary Key។",
                  "<strong>2NF (Second Normal Form)</strong> — បំពេញ 1NF ហើយគ្រប់ Column ដែលមិនមែនជា Key ត្រូវពឹងផ្អែកទាំងស្រុងលើ Primary Key ទាំងមូល (សំខាន់សម្រាប់ Composite Key)។ ឧ. កុំដាក់ <code>ProductName</code> ក្នុងតារាង <code>OrderItems</code> ព្រោះវាពឹងតែលើ <code>ProductID</code> មិនមែន <code>OrderID</code> ទេ។",
                  "<strong>3NF (Third Normal Form)</strong> — បំពេញ 2NF ហើយគ្មាន Transitive Dependency (Column មិនមែន Key មិនត្រូវពឹងលើ Column មិនមែន Key ផ្សេងទៀតទេ)។ ឧ. ក្នុងតារាង <code>Products</code> កុំដាក់ <code>CategoryName</code> ផ្ទាល់ ត្រូវដាក់តែ <code>CategoryID</code> ហើយបំបែកទៅតារាង <code>Categories</code>។"
                ]
              }
            ]
          }
        ],
        quiz: [
          {
            question: "ដើម្បីបង្ហាញទំនាក់ទំនង Many-to-Many (M:N) រវាងតារាង Students និង Courses តើត្រូវរចនាដូចម្តេច?",
            options: [
              "ដាក់ CourseID ច្រើនចូលក្នុង Cell តែមួយដោយខណ្ឌក្បៀស",
              "បង្កើតតារាងកណ្តាល (Junction Table) ដូចជា Enrollments ដែលមាន StudentID និង CourseID ជា Foreign Key",
              "ដាក់ UNIQUE លើតារាង Students",
              "លុប Primary Key ទាំងអស់ចេញ"
            ],
            answerIndex: 1,
            explanation: "ទំនាក់ទំនង M:N ត្រូវតែបំបែកដោយតារាងកណ្តាល (Junction/Bridge Table) ដើម្បីរក្សាទុកការភ្ជាប់រវាង Primary Key នៃតារាងទាំងពីរ។"
          }
        ]
      },
      {
        id: "06-dml-insert-update-delete-merge",
        number: 6,
        shortTitle: "INSERT, UPDATE, DELETE និង MERGE",
        title: "មេរៀនទី ៦៖ ការបញ្ចូល កែប្រែ និងលុបទិន្នន័យ (DML)",
        level: "កម្រិតមូលដ្ឋាន",
        duration: "២០ នាទី",
        summary: "រៀនប្រើ INSERT (Single/Multi-row/OUTPUT), UPDATE ដោយសុវត្ថិភាព, UPDATE ជាមួយ JOIN, Soft Delete និង MERGE (Upsert)។",
        objectives: [
          "បញ្ចូលទិន្នន័យមួយជួរ ច្រើនជួរ និងប្រើ OUTPUT INSERTED ដើម្បីយក ID ដែលទើបបង្កើត",
          "កែប្រែទិន្នន័យជាមួយ UPDATE និង UPDATE ... FROM JOIN",
          "លុបទិន្នន័យដោយសុវត្ថិភាព និងអនុវត្តគំនិត Soft Delete",
          "ប្រើប្រាស់ពាក្យបញ្ជា MERGE សម្រាប់ធ្វើ Upsert ក្នុងប្រព័ន្ធ Sync ទិន្នន័យ"
        ],
        sections: [
          {
            id: "insert-patterns",
            heading: "១. ការបញ្ចូលទិន្នន័យ (INSERT INTO & OUTPUT)",
            blocks: [
              {
                type: "code",
                caption: "របៀប INSERT ៣ បែប និងការទាញយក ID ថ្មីដោយ OUTPUT",
                lang: "T-SQL",
                code: `USE ShopKH;
GO

-- ក. បញ្ចូល ១ ជួរ និងប្រើ OUTPUT ដើម្បីមើលជួរដែលទើបបញ្ចូលភ្លាមៗ
INSERT INTO dbo.Customers (FullName, Phone, City)
OUTPUT inserted.CustomerID, inserted.FullName, inserted.CreatedAt
VALUES (N'វណ្ណ សុវណ្ណារី', '017-900-505', N'កំពត');

-- ខ. បញ្ចូលច្រើនជួរក្នុងពាក្យបញ្ជាតែមួយ (លឿនជាងការរត់ INSERT ច្រើនដង)
INSERT INTO dbo.Products (ProductName, CategoryID, UnitPrice, StockQty)
VALUES
    (N'អេក្រង់ Monitor 27" 4K', 3, 320.00, 14),
    (N'កាស Bluetooth Noise Cancelling', 3, 145.00, 30);

-- គ. បញ្ចូលទិន្នន័យដោយទាញចេញពីតារាងផ្សេង (INSERT INTO ... SELECT)
-- ឧទាហរណ៍ចម្លងអតិថិជននៅភ្នំពេញចូលតារាងបណ្តោះអាសន្ន
CREATE TABLE #PhnomPenhVIP (
    CustomerID INT,
    FullName   NVARCHAR(120)
);

INSERT INTO #PhnomPenhVIP (CustomerID, FullName)
SELECT CustomerID, FullName
FROM dbo.Customers
WHERE City = N'ភ្នំពេញ';

SELECT * FROM #PhnomPenhVIP;
DROP TABLE #PhnomPenhVIP;`
              }
            ]
          },
          {
            id: "update-and-delete",
            heading: "២. ការកែប្រែ (UPDATE) និងលុបទិន្នន័យ (DELETE)",
            blocks: [
              {
                type: "callout",
                variant: "warning",
                title: "ច្បាប់មាសមុនពេលរត់ UPDATE ឬ DELETE!",
                html: "<p>ការភ្លេចសរសេរ <code>WHERE</code> ពេលរត់ <code>UPDATE</code> ឬ <code>DELETE</code> នឹងធ្វើឱ្យខូច ឬបាត់ទិន្នន័យ<strong>ទាំងតារាង</strong>! វិធីការពារល្អបំផុត៖ (១) សរសេរ <code>SELECT *</code> ជាមួយលក្ខខណ្ឌ <code>WHERE</code> នោះសិន ដើម្បីពិនិត្យចំនួនជួរ និង (២) រុំក្នុង <code>BEGIN TRAN ... ROLLBACK/COMMIT</code>។</p>"
              },
              {
                type: "code",
                caption: "ការប្រើ UPDATE ធម្មតា, UPDATE ជាមួយ JOIN និង Soft Delete",
                lang: "T-SQL",
                code: `-- ១. កែប្រែតម្លៃ និងស្តុកនៃទំនិញជាក់លាក់មួយ
UPDATE dbo.Products
SET UnitPrice = 60.00,
    StockQty  = StockQty + 10
WHERE ProductID = 5;

-- ២. បញ្ចុះតម្លៃ 10% លើគ្រប់ទំនិញក្នុងប្រភេទ "គ្រឿងបន្ថែម" (UPDATE ជាមួយ JOIN)
UPDATE p
SET p.UnitPrice = ROUND(p.UnitPrice * 0.90, 2)
OUTPUT deleted.ProductName, deleted.UnitPrice AS OldPrice, inserted.UnitPrice AS NewPrice
FROM dbo.Products AS p
INNER JOIN dbo.Categories AS c ON p.CategoryID = c.CategoryID
WHERE c.CategoryName = N'គ្រឿងបន្ថែម';

-- ៣. Soft Delete (ល្អជាង Hard Delete ដើម្បីកុំឱ្យបាត់ប្រវត្តិវិក្កយបត្រ)
UPDATE dbo.Products
SET IsActive = 0
WHERE ProductID = 6;

-- ៤. Hard Delete (ប្រើពេលពិតជាចង់លុបចោល ហើយគ្មាន Foreign Key ភ្ជាប់)
DELETE FROM dbo.Customers
WHERE Phone = '017-900-505';`
              }
            ]
          },
          {
            id: "merge-upsert",
            heading: "៣. ការប្រើ MERGE (Upsert: បញ្ចូល ឬកែប្រែក្នុងពេលតែមួយ)",
            blocks: [
              {
                type: "p",
                html: "<code>MERGE</code> អនុញ្ញាតឱ្យអ្នកប្រៀបធៀបតារាងប្រភព (Source) ជាមួយតារាងគោលដៅ (Target)៖ បើរកឃើញទិន្នន័យដូចគ្នាឱ្យ <code>UPDATE</code> បើមិនទាន់មានឱ្យ <code>INSERT</code>។ វាមានប្រយោជន៍ខ្លាំងពេល Import តម្លៃទំនិញពី Excel ឬប្រព័ន្ធខាងក្រៅ។"
              },
              {
                type: "code",
                caption: "ឧទាហរណ៍ MERGE ដើម្បីធ្វើបច្ចុប្បន្នភាពបញ្ជីតម្លៃទំនិញ",
                lang: "T-SQL",
                code: `-- តារាងប្រភពបណ្តោះអាសន្នពីការ Import
DECLARE @PriceImport TABLE (
    ProductName NVARCHAR(150),
    CategoryID  INT,
    NewPrice    DECIMAL(10,2),
    AddStock    INT
);

INSERT INTO @PriceImport VALUES
    (N'កុំព្យូទ័រ ThinkPad X1', 1, 1290.00, 5),   -- មានស្រាប់ -> UPDATE
    (N'ទូរស័ព្ទ Pixel 9 Pro', 2, 999.00, 10);   -- ថ្មី -> INSERT

MERGE INTO dbo.Products AS target
USING @PriceImport AS source
   ON target.ProductName = source.ProductName
WHEN MATCHED THEN
    UPDATE SET
        target.UnitPrice = source.NewPrice,
        target.StockQty  = target.StockQty + source.AddStock
WHEN NOT MATCHED BY TARGET THEN
    INSERT (ProductName, CategoryID, UnitPrice, StockQty)
    VALUES (source.ProductName, source.CategoryID, source.NewPrice, source.AddStock)
OUTPUT $action AS ActionTaken, inserted.ProductName, inserted.UnitPrice;`
              }
            ]
          }
        ],
        quiz: [
          {
            question: "ហេតុអ្វីបានជាប្រព័ន្ធអាជីវកម្មពិតនិយមប្រើ Soft Delete (ឧ. SET IsActive = 0) ជាជាង DELETE ទំនិញ ឬអតិថិជនចោល?",
            options: [
              "ព្រោះ DELETE មិនដំណើរការក្នុង SQL Server",
              "ដើម្បីរក្សាប្រវត្តិវិក្កយបត្រ របាយការណ៍ហិរញ្ញវត្ថុ និងជៀសវាងកំហុស Foreign Key",
              "ព្រោះ Soft Delete ជួយកាត់បន្ថយទំហំ Disk ភ្លាមៗ",
              "ព្រោះ Soft Delete មិនត្រូវការ WHERE"
            ],
            answerIndex: 1,
            explanation: "ការប្រើ Soft Delete (IsActive = 0 ឬ IsDeleted = 1) រក្សាភាពត្រឹមត្រូវនៃប្រវត្តិលក់ពីមុន និងអាចស្តារទិន្នន័យមកវិញបានងាយស្រួល។"
          }
        ]
      }
    ]
  });
})();
