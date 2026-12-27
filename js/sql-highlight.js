/* Zero-dependency T-SQL syntax highlighter */
(function () {
  "use strict";

  const KEYWORDS = new Set([
    "ADD", "AFTER", "ALL", "ALTER", "AND", "ANY", "AS", "ASC", "AUTHORIZATION",
    "BACKUP", "BEGIN", "BETWEEN", "BREAK", "BY",
    "CASCADE", "CASE", "CAST", "CATCH", "CHECK", "CLOSE", "CLUSTERED", "COALESCE",
    "COLLATE", "COLUMN", "COMMIT", "CONSTRAINT", "CONTAINS", "CONTINUE", "CONVERT",
    "CREATE", "CROSS", "CUBE", "CURRENT", "CURSOR",
    "DATABASE", "DBCC", "DEALLOCATE", "DECLARE", "DEFAULT", "DELETE", "DENY",
    "DESC", "DIFFERENTIAL", "DISK", "DISTINCT", "DROP",
    "ELSE", "END", "ESCAPE", "EXCEPT", "EXEC", "EXECUTE", "EXISTS", "EXIT",
    "FETCH", "FILE", "FILLFACTOR", "FOLLOWING", "FOR", "FOREIGN", "FORMAT", "FROM", "FULL", "FUNCTION",
    "GO", "GOTO", "GRANT", "GROUP", "GROUPING",
    "HAVING",
    "IDENTITY", "IF", "IGNORE", "IN", "INCLUDE", "INDEX", "INIT", "INNER", "INSERT", "INSERTED",
    "INSTEAD", "INTERSECT", "INTO", "IS", "ISOLATION",
    "JOIN",
    "KEY",
    "LEFT", "LEVEL", "LIKE", "LOG", "LOGIN",
    "MASKED", "MATCHED", "MERGE", "MOVE",
    "NEXT", "NO", "NOCOUNT", "NONCLUSTERED", "NORECOVERY", "NOT", "NULL", "NULLS",
    "OF", "OFF", "OFFSET", "ON", "ONLY", "OPEN", "OPTION", "OR", "ORDER", "OUTER", "OUTPUT", "OVER",
    "PARTITION", "PERCENT", "PIVOT", "PLAN", "PRECEDING", "PRIMARY", "PRINT", "PROC", "PROCEDURE",
    "RAISERROR", "RANGE", "READ", "REBUILD", "RECOVERY", "REFERENCES", "REORGANIZE",
    "REPEATABLE", "REPLACE", "RESPECT", "RESTORE", "RESTRICT", "RETURN", "RETURNS", "REVOKE",
    "RIGHT", "ROLE", "ROLLBACK", "ROLLUP", "ROW", "ROWS",
    "SAVE", "SCHEMA", "SCHEMABINDING", "SECURITY", "SELECT", "SERIALIZABLE", "SERVER",
    "SET", "SETS", "SNAPSHOT", "SOME", "STATISTICS", "STATS", "STOPAT",
    "TABLE", "TARGET", "THEN", "THROW", "TIME", "TO", "TOP", "TRAN", "TRANSACTION",
    "TRIGGER", "TRUNCATE", "TRY",
    "UNBOUNDED", "UNCOMMITTED", "UNION", "UNIQUE", "UNPIVOT", "UPDATE", "USE", "USER", "USING",
    "VALUES", "VIEW",
    "WHEN", "WHERE", "WHILE", "WINDOW", "WITH", "WITHOUT", "XACT_ABORT"
  ]);

  const TYPES = new Set([
    "BIGINT", "BINARY", "BIT", "CHAR", "DATE", "DATETIME", "DATETIME2", "DATETIMEOFFSET",
    "DECIMAL", "FLOAT", "INT", "INTEGER", "MONEY", "NCHAR", "NUMERIC", "NVARCHAR",
    "REAL", "SMALLDATETIME", "SMALLINT", "SMALLMONEY", "TIME", "TINYINT",
    "UNIQUEIDENTIFIER", "VARBINARY", "VARCHAR", "XML"
  ]);

  const FUNCTIONS = new Set([
    "ABS", "AVG", "CEILING", "CONCAT", "CONCAT_WS", "COUNT", "CUME_DIST", "CURRENT_TIMESTAMP",
    "DATEADD", "DATEDIFF", "DATENAME", "DATEPART", "DAY", "DB_NAME", "DENSE_RANK",
    "EOMONTH", "ERROR_LINE", "ERROR_MESSAGE", "ERROR_NUMBER", "ERROR_PROCEDURE",
    "ERROR_SEVERITY", "ERROR_STATE", "FIRST_VALUE", "FLOOR", "GETDATE", "GETUTCDATE",
    "IIF", "ISDATE", "ISJSON", "ISNULL", "ISNUMERIC", "JSON_QUERY", "JSON_VALUE",
    "LAG", "LAST_VALUE", "LEAD", "LEFT", "LEN", "LOWER", "LTRIM",
    "MAX", "MIN", "MONTH", "NEWID", "NTILE", "NULLIF",
    "OPENJSON", "PERCENT_RANK", "PERCENTILE_CONT", "PERCENTILE_DISC",
    "RANK", "REPLACE", "REVERSE", "RIGHT", "ROUND", "ROW_NUMBER", "RTRIM",
    "SCOPE_IDENTITY", "STRING_AGG", "STRING_SPLIT", "SUBSTRING", "SUM", "SYSDATETIME",
    "TRIM", "TRY_CAST", "TRY_CONVERT", "UPPER", "XACT_STATE", "YEAR"
  ]);

  function escapeHtml(text) {
    return text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function highlightTSQL(source) {
    const tokenRegex =
      /(--[^\n]*|\/\*[\s\S]*?\*\/|N?'(?:''|[^'])*'|@@?[A-Za-z_][A-Za-z0-9_]*|\b\d+(?:\.\d+)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b)/g;

    let result = "";
    let lastIndex = 0;
    let match;

    while ((match = tokenRegex.exec(source)) !== null) {
      if (match.index > lastIndex) {
        result += escapeHtml(source.slice(lastIndex, match.index));
      }

      const token = match[0];
      const escaped = escapeHtml(token);

      if (token.startsWith("--") || token.startsWith("/*")) {
        result += `<span class="sql-comment">${escaped}</span>`;
      } else if (token.startsWith("'") || token.startsWith("N'")) {
        result += `<span class="sql-str">${escaped}</span>`;
      } else if (token.startsWith("@")) {
        result += `<span class="sql-var">${escaped}</span>`;
      } else if (/^\d/.test(token)) {
        result += `<span class="sql-num">${escaped}</span>`;
      } else {
        const upper = token.toUpperCase();
        if (TYPES.has(upper)) {
          result += `<span class="sql-type">${escaped}</span>`;
        } else if (FUNCTIONS.has(upper)) {
          result += `<span class="sql-fn">${escaped}</span>`;
        } else if (KEYWORDS.has(upper)) {
          result += `<span class="sql-kw">${escaped}</span>`;
        } else {
          result += escaped;
        }
      }

      lastIndex = tokenRegex.lastIndex;
    }

    if (lastIndex < source.length) {
      result += escapeHtml(source.slice(lastIndex));
    }

    return result;
  }

  function highlightBash(source) {
    const tokenRegex = /(#[^\n]*|"(?:\\.|[^"])*"|'(?:[^'])*'|\b(?:docker|compose|run|exec|ps|logs|stop|start|rm|cp|volume|pull|sqlcmd|up|down)\b|--?[a-zA-Z0-9-]+|\$[A-Za-z_][A-Za-z0-9_]*)/g;
    let result = "";
    let lastIndex = 0;
    let match;

    while ((match = tokenRegex.exec(source)) !== null) {
      if (match.index > lastIndex) {
        result += escapeHtml(source.slice(lastIndex, match.index));
      }
      const token = match[0];
      const escaped = escapeHtml(token);
      if (token.startsWith("#")) {
        result += `<span class="sql-comment">${escaped}</span>`;
      } else if (token.startsWith('"') || token.startsWith("'")) {
        result += `<span class="sql-str">${escaped}</span>`;
      } else if (token.startsWith("-")) {
        result += `<span class="sql-type">${escaped}</span>`;
      } else if (token.startsWith("$")) {
        result += `<span class="sql-var">${escaped}</span>`;
      } else {
        result += `<span class="sql-kw">${escaped}</span>`;
      }
      lastIndex = tokenRegex.lastIndex;
    }

    if (lastIndex < source.length) {
      result += escapeHtml(source.slice(lastIndex));
    }
    return result;
  }

  function highlightYaml(source) {
    return source
      .split("\n")
      .map((line) => {
        const trimmed = line.trim();
        if (trimmed.startsWith("#")) {
          return `<span class="sql-comment">${escapeHtml(line)}</span>`;
        }
        const keyMatch = line.match(/^(\s*-?\s*)([A-Za-z0-9_.-]+)(:)(\s*)(.*)$/);
        if (keyMatch) {
          const [, indent, key, colon, space, val] = keyMatch;
          let styledVal = escapeHtml(val);
          if (val.startsWith('"') || val.startsWith("'")) {
            styledVal = `<span class="sql-str">${styledVal}</span>`;
          } else if (/^\d+$/.test(val.trim())) {
            styledVal = `<span class="sql-num">${styledVal}</span>`;
          } else if (val.includes("#")) {
            const hashIdx = val.indexOf("#");
            styledVal = `${escapeHtml(val.slice(0, hashIdx))}<span class="sql-comment">${escapeHtml(val.slice(hashIdx))}</span>`;
          }
          return `${escapeHtml(indent)}<span class="sql-kw">${escapeHtml(key)}</span>${colon}${space}${styledVal}`;
        }
        if (trimmed.startsWith("- ")) {
          const idx = line.indexOf("- ");
          return `${escapeHtml(line.slice(0, idx + 2))}<span class="sql-str">${escapeHtml(line.slice(idx + 2))}</span>`;
        }
        return escapeHtml(line);
      })
      .join("\n");
  }

  window.SQLKH_HIGHLIGHT = function (source, lang) {
    const l = (lang || "T-SQL").toLowerCase();
    if (l === "bash" || l === "shell" || l === "sh" || l === "cli") {
      return highlightBash(source);
    }
    if (l === "yaml" || l === "yml" || l === "docker compose") {
      return highlightYaml(source);
    }
    return highlightTSQL(source);
  };
  window.SQL_COURSE_PARTS = window.SQL_COURSE_PARTS || [];
})();
