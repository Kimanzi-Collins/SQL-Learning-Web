export interface SQLExample {
  title: string;
  description: string;
  syntax: string;
  example: string;
  explanation: string;
  visualBefore?: TableData;
  visualAfter?: TableData;
  visualResult?: TableData;
  note?: string;
}

export interface TableData {
  tableName: string;
  columns: string[];
  rows: (string | number | null)[][];
  highlight?: number[];
  deleted?: number[];
  added?: number[];
}

export interface SQLCategory {
  id: string;
  name: string;
  fullName: string;
  description: string;
  color: string;
  gradient: string;
  icon: string;
  commands: SQLExample[];
}

export const sqlCategories: SQLCategory[] = [
  {
    id: 'ddl',
    name: 'DDL',
    fullName: 'Data Definition Language',
    description: 'Commands used to define and modify the structure of database objects like tables, indexes, and schemas.',
    color: '#6366f1',
    gradient: 'from-indigo-500 to-purple-600',
    icon: '🏗️',
    commands: [
      {
        title: 'CREATE TABLE',
        description: 'Creates a new table in the database with specified columns and data types.',
        syntax: 'CREATE TABLE table_name (\n  column1 datatype constraint,\n  column2 datatype constraint,\n  ...\n);',
        example: `CREATE TABLE employees (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) UNIQUE,
  department VARCHAR(50),
  salary DECIMAL(10,2),
  hire_date DATE DEFAULT CURRENT_DATE
);`,
        explanation: 'This creates an "employees" table with 6 columns. The id column auto-increments, name cannot be null, and email must be unique.',
        visualAfter: {
          tableName: 'employees',
          columns: ['id', 'name', 'email', 'department', 'salary', 'hire_date'],
          rows: [],
          highlight: [],
        },
        note: 'The table is created empty. Use INSERT to add data.',
      },
      {
        title: 'ALTER TABLE - ADD COLUMN',
        description: 'Adds a new column to an existing table.',
        syntax: 'ALTER TABLE table_name\nADD column_name datatype;',
        example: `ALTER TABLE employees
ADD phone VARCHAR(15);`,
        explanation: 'Adds a "phone" column to the employees table. Existing rows will have NULL for this new column.',
        visualBefore: {
          tableName: 'employees',
          columns: ['id', 'name', 'email', 'department'],
          rows: [
            [1, 'Alice', 'alice@co.com', 'Engineering'],
            [2, 'Bob', 'bob@co.com', 'Marketing'],
          ],
        },
        visualAfter: {
          tableName: 'employees',
          columns: ['id', 'name', 'email', 'department', 'phone'],
          rows: [
            [1, 'Alice', 'alice@co.com', 'Engineering', null],
            [2, 'Bob', 'bob@co.com', 'Marketing', null],
          ],
          highlight: [4],
        },
      },
      {
        title: 'ALTER TABLE - MODIFY COLUMN',
        description: 'Changes the data type or constraints of an existing column.',
        syntax: 'ALTER TABLE table_name\nMODIFY COLUMN column_name new_datatype;',
        example: `ALTER TABLE employees
MODIFY COLUMN name VARCHAR(200) NOT NULL;`,
        explanation: 'Changes the "name" column to allow up to 200 characters instead of 100.',
        visualBefore: {
          tableName: 'Column Definition',
          columns: ['Column', 'Type', 'Constraint'],
          rows: [['name', 'VARCHAR(100)', 'NOT NULL']],
        },
        visualAfter: {
          tableName: 'Column Definition',
          columns: ['Column', 'Type', 'Constraint'],
          rows: [['name', 'VARCHAR(200)', 'NOT NULL']],
          highlight: [1],
        },
      },
      {
        title: 'ALTER TABLE - DROP COLUMN',
        description: 'Removes a column from an existing table.',
        syntax: 'ALTER TABLE table_name\nDROP COLUMN column_name;',
        example: `ALTER TABLE employees
DROP COLUMN phone;`,
        explanation: 'Removes the "phone" column and all its data from the employees table permanently.',
        visualBefore: {
          tableName: 'employees',
          columns: ['id', 'name', 'email', 'phone'],
          rows: [
            [1, 'Alice', 'alice@co.com', '555-0101'],
            [2, 'Bob', 'bob@co.com', '555-0102'],
          ],
        },
        visualAfter: {
          tableName: 'employees',
          columns: ['id', 'name', 'email'],
          rows: [
            [1, 'Alice', 'alice@co.com'],
            [2, 'Bob', 'bob@co.com'],
          ],
        },
      },
      {
        title: 'DROP TABLE',
        description: 'Deletes an entire table and all its data permanently.',
        syntax: 'DROP TABLE table_name;',
        example: `DROP TABLE employees;`,
        explanation: 'Completely removes the "employees" table. This action is irreversible!',
        visualBefore: {
          tableName: 'employees',
          columns: ['id', 'name', 'email'],
          rows: [
            [1, 'Alice', 'alice@co.com'],
            [2, 'Bob', 'bob@co.com'],
          ],
        },
        visualAfter: {
          tableName: '❌ Table "employees" no longer exists',
          columns: [],
          rows: [],
        },
        note: '⚠️ DROP TABLE is permanent and cannot be rolled back!',
      },
      {
        title: 'TRUNCATE TABLE',
        description: 'Removes all rows from a table but keeps the table structure.',
        syntax: 'TRUNCATE TABLE table_name;',
        example: `TRUNCATE TABLE employees;`,
        explanation: 'Removes all data from the table but keeps columns, constraints, and indexes intact.',
        visualBefore: {
          tableName: 'employees',
          columns: ['id', 'name', 'email'],
          rows: [
            [1, 'Alice', 'alice@co.com'],
            [2, 'Bob', 'bob@co.com'],
            [3, 'Charlie', 'charlie@co.com'],
          ],
        },
        visualAfter: {
          tableName: 'employees',
          columns: ['id', 'name', 'email'],
          rows: [],
        },
        note: 'Faster than DELETE for removing all rows. Cannot be rolled back in most databases.',
      },
      {
        title: 'CREATE INDEX',
        description: 'Creates an index to speed up data retrieval.',
        syntax: 'CREATE INDEX index_name\nON table_name (column1, column2);',
        example: `CREATE INDEX idx_employee_dept
ON employees (department);`,
        explanation: 'Creates an index on the department column to speed up queries that filter or sort by department.',
        visualAfter: {
          tableName: 'Index: idx_employee_dept',
          columns: ['Index Column', 'Table', 'Type'],
          rows: [['department', 'employees', 'Non-Unique']],
        },
        note: 'Indexes speed up reads but can slow down writes.',
      },
      {
        title: 'RENAME TABLE',
        description: 'Renames an existing table.',
        syntax: 'ALTER TABLE old_name\nRENAME TO new_name;',
        example: `ALTER TABLE employees
RENAME TO staff;`,
        explanation: 'Renames the "employees" table to "staff". All data and structure are preserved.',
        visualBefore: {
          tableName: 'employees',
          columns: ['id', 'name'],
          rows: [[1, 'Alice'], [2, 'Bob']],
        },
        visualAfter: {
          tableName: 'staff',
          columns: ['id', 'name'],
          rows: [[1, 'Alice'], [2, 'Bob']],
        },
      },
    ],
  },
  {
    id: 'dml',
    name: 'DML',
    fullName: 'Data Manipulation Language',
    description: 'Commands used to manipulate data stored in database tables — insert, update, and delete records.',
    color: '#10b981',
    gradient: 'from-emerald-500 to-teal-600',
    icon: '✏️',
    commands: [
      {
        title: 'INSERT INTO',
        description: 'Inserts a new row into a table.',
        syntax: 'INSERT INTO table_name (col1, col2, ...)\nVALUES (val1, val2, ...);',
        example: `INSERT INTO employees (name, email, department, salary)
VALUES ('Alice Johnson', 'alice@company.com', 'Engineering', 85000.00);`,
        explanation: 'Adds a new employee record. The id auto-increments, so we skip it.',
        visualBefore: {
          tableName: 'employees',
          columns: ['id', 'name', 'email', 'department', 'salary'],
          rows: [],
        },
        visualAfter: {
          tableName: 'employees',
          columns: ['id', 'name', 'email', 'department', 'salary'],
          rows: [
            [1, 'Alice Johnson', 'alice@company.com', 'Engineering', 85000],
          ],
          added: [0],
        },
      },
      {
        title: 'INSERT INTO (Multiple Rows)',
        description: 'Inserts multiple rows in a single statement.',
        syntax: 'INSERT INTO table_name (col1, col2)\nVALUES\n  (val1, val2),\n  (val3, val4),\n  (val5, val6);',
        example: `INSERT INTO employees (name, email, department, salary)
VALUES
  ('Bob Smith', 'bob@company.com', 'Marketing', 72000),
  ('Charlie Lee', 'charlie@company.com', 'Engineering', 91000),
  ('Diana Ross', 'diana@company.com', 'HR', 68000);`,
        explanation: 'Inserts three employees at once. More efficient than separate INSERT statements.',
        visualBefore: {
          tableName: 'employees',
          columns: ['id', 'name', 'department', 'salary'],
          rows: [[1, 'Alice Johnson', 'Engineering', 85000]],
        },
        visualAfter: {
          tableName: 'employees',
          columns: ['id', 'name', 'department', 'salary'],
          rows: [
            [1, 'Alice Johnson', 'Engineering', 85000],
            [2, 'Bob Smith', 'Marketing', 72000],
            [3, 'Charlie Lee', 'Engineering', 91000],
            [4, 'Diana Ross', 'HR', 68000],
          ],
          added: [1, 2, 3],
        },
      },
      {
        title: 'UPDATE',
        description: 'Modifies existing records in a table.',
        syntax: 'UPDATE table_name\nSET col1 = val1, col2 = val2\nWHERE condition;',
        example: `UPDATE employees
SET salary = 95000, department = 'Senior Engineering'
WHERE name = 'Alice Johnson';`,
        explanation: 'Updates Alice\'s salary to 95000 and changes her department. The WHERE clause ensures only her record is changed.',
        visualBefore: {
          tableName: 'employees',
          columns: ['id', 'name', 'department', 'salary'],
          rows: [
            [1, 'Alice Johnson', 'Engineering', 85000],
            [2, 'Bob Smith', 'Marketing', 72000],
            [3, 'Charlie Lee', 'Engineering', 91000],
          ],
        },
        visualAfter: {
          tableName: 'employees',
          columns: ['id', 'name', 'department', 'salary'],
          rows: [
            [1, 'Alice Johnson', 'Senior Engineering', 95000],
            [2, 'Bob Smith', 'Marketing', 72000],
            [3, 'Charlie Lee', 'Engineering', 91000],
          ],
          highlight: [0],
        },
        note: '⚠️ Always use WHERE with UPDATE to avoid changing all rows!',
      },
      {
        title: 'UPDATE (Multiple Rows)',
        description: 'Updates multiple rows matching a condition.',
        syntax: 'UPDATE table_name\nSET column = value\nWHERE condition;',
        example: `UPDATE employees
SET salary = salary * 1.10
WHERE department = 'Engineering';`,
        explanation: 'Gives a 10% raise to all employees in the Engineering department.',
        visualBefore: {
          tableName: 'employees',
          columns: ['id', 'name', 'department', 'salary'],
          rows: [
            [1, 'Alice', 'Engineering', 85000],
            [2, 'Bob', 'Marketing', 72000],
            [3, 'Charlie', 'Engineering', 91000],
          ],
        },
        visualAfter: {
          tableName: 'employees',
          columns: ['id', 'name', 'department', 'salary'],
          rows: [
            [1, 'Alice', 'Engineering', 93500],
            [2, 'Bob', 'Marketing', 72000],
            [3, 'Charlie', 'Engineering', 100100],
          ],
          highlight: [0, 2],
        },
      },
      {
        title: 'DELETE',
        description: 'Removes rows from a table based on a condition.',
        syntax: 'DELETE FROM table_name\nWHERE condition;',
        example: `DELETE FROM employees
WHERE id = 2;`,
        explanation: 'Deletes the employee with id=2 (Bob). The row is permanently removed.',
        visualBefore: {
          tableName: 'employees',
          columns: ['id', 'name', 'department', 'salary'],
          rows: [
            [1, 'Alice', 'Engineering', 85000],
            [2, 'Bob', 'Marketing', 72000],
            [3, 'Charlie', 'Engineering', 91000],
          ],
        },
        visualAfter: {
          tableName: 'employees',
          columns: ['id', 'name', 'department', 'salary'],
          rows: [
            [1, 'Alice', 'Engineering', 85000],
            [3, 'Charlie', 'Engineering', 91000],
          ],
          deleted: [],
        },
        note: '⚠️ Always use WHERE with DELETE. Without it, ALL rows will be deleted!',
      },
      {
        title: 'INSERT INTO ... SELECT',
        description: 'Inserts data from one table into another using a SELECT query.',
        syntax: 'INSERT INTO table2 (col1, col2)\nSELECT col1, col2\nFROM table1\nWHERE condition;',
        example: `INSERT INTO senior_staff (name, department)
SELECT name, department
FROM employees
WHERE salary > 80000;`,
        explanation: 'Copies names and departments of high-earning employees into a separate "senior_staff" table.',
        visualBefore: {
          tableName: 'employees',
          columns: ['id', 'name', 'department', 'salary'],
          rows: [
            [1, 'Alice', 'Engineering', 85000],
            [2, 'Bob', 'Marketing', 72000],
            [3, 'Charlie', 'Engineering', 91000],
          ],
        },
        visualAfter: {
          tableName: 'senior_staff (new entries)',
          columns: ['name', 'department'],
          rows: [
            ['Alice', 'Engineering'],
            ['Charlie', 'Engineering'],
          ],
          added: [0, 1],
        },
      },
      {
        title: 'MERGE / UPSERT',
        description: 'Inserts or updates records based on whether they already exist.',
        syntax: `MERGE INTO target_table AS t
USING source_table AS s
ON t.id = s.id
WHEN MATCHED THEN UPDATE SET t.col = s.col
WHEN NOT MATCHED THEN INSERT (cols) VALUES (vals);`,
        example: `-- MySQL syntax (INSERT ... ON DUPLICATE KEY)
INSERT INTO employees (id, name, salary)
VALUES (1, 'Alice', 95000)
ON DUPLICATE KEY UPDATE
  salary = VALUES(salary);`,
        explanation: 'If employee with id=1 exists, update their salary. If not, insert a new record.',
        visualBefore: {
          tableName: 'employees',
          columns: ['id', 'name', 'salary'],
          rows: [
            [1, 'Alice', 85000],
            [2, 'Bob', 72000],
          ],
        },
        visualAfter: {
          tableName: 'employees',
          columns: ['id', 'name', 'salary'],
          rows: [
            [1, 'Alice', 95000],
            [2, 'Bob', 72000],
          ],
          highlight: [0],
        },
      },
    ],
  },
  {
    id: 'dql',
    name: 'DQL',
    fullName: 'Data Query Language',
    description: 'Commands used to retrieve and query data from database tables.',
    color: '#f59e0b',
    gradient: 'from-amber-500 to-orange-600',
    icon: '🔍',
    commands: [
      {
        title: 'SELECT (All Columns)',
        description: 'Retrieves all columns from a table.',
        syntax: 'SELECT * FROM table_name;',
        example: `SELECT * FROM employees;`,
        explanation: 'The asterisk (*) selects all columns. Returns every row in the employees table.',
        visualBefore: {
          tableName: 'employees',
          columns: ['id', 'name', 'email', 'department', 'salary'],
          rows: [
            [1, 'Alice', 'alice@co.com', 'Engineering', 85000],
            [2, 'Bob', 'bob@co.com', 'Marketing', 72000],
            [3, 'Charlie', 'charlie@co.com', 'Engineering', 91000],
            [4, 'Diana', 'diana@co.com', 'HR', 68000],
          ],
        },
        visualResult: {
          tableName: 'Query Result',
          columns: ['id', 'name', 'email', 'department', 'salary'],
          rows: [
            [1, 'Alice', 'alice@co.com', 'Engineering', 85000],
            [2, 'Bob', 'bob@co.com', 'Marketing', 72000],
            [3, 'Charlie', 'charlie@co.com', 'Engineering', 91000],
            [4, 'Diana', 'diana@co.com', 'HR', 68000],
          ],
        },
      },
      {
        title: 'SELECT (Specific Columns)',
        description: 'Retrieves only specified columns.',
        syntax: 'SELECT col1, col2 FROM table_name;',
        example: `SELECT name, salary FROM employees;`,
        explanation: 'Returns only the name and salary columns for all employees.',
        visualBefore: {
          tableName: 'employees',
          columns: ['id', 'name', 'email', 'department', 'salary'],
          rows: [
            [1, 'Alice', 'alice@co.com', 'Engineering', 85000],
            [2, 'Bob', 'bob@co.com', 'Marketing', 72000],
            [3, 'Charlie', 'charlie@co.com', 'Engineering', 91000],
          ],
        },
        visualResult: {
          tableName: 'Query Result',
          columns: ['name', 'salary'],
          rows: [
            ['Alice', 85000],
            ['Bob', 72000],
            ['Charlie', 91000],
          ],
          highlight: [0, 1, 2],
        },
      },
      {
        title: 'SELECT ... WHERE',
        description: 'Filters rows based on a condition.',
        syntax: 'SELECT * FROM table_name\nWHERE condition;',
        example: `SELECT name, salary FROM employees
WHERE department = 'Engineering';`,
        explanation: 'Returns only employees in the Engineering department.',
        visualBefore: {
          tableName: 'employees',
          columns: ['id', 'name', 'department', 'salary'],
          rows: [
            [1, 'Alice', 'Engineering', 85000],
            [2, 'Bob', 'Marketing', 72000],
            [3, 'Charlie', 'Engineering', 91000],
            [4, 'Diana', 'HR', 68000],
          ],
        },
        visualResult: {
          tableName: 'Query Result',
          columns: ['name', 'salary'],
          rows: [
            ['Alice', 85000],
            ['Charlie', 91000],
          ],
          highlight: [0, 1],
        },
      },
      {
        title: 'SELECT ... ORDER BY',
        description: 'Sorts the result set by specified columns.',
        syntax: 'SELECT * FROM table_name\nORDER BY column ASC|DESC;',
        example: `SELECT name, salary FROM employees
ORDER BY salary DESC;`,
        explanation: 'Returns all employees sorted by salary from highest to lowest.',
        visualBefore: {
          tableName: 'employees',
          columns: ['id', 'name', 'salary'],
          rows: [
            [1, 'Alice', 85000],
            [2, 'Bob', 72000],
            [3, 'Charlie', 91000],
            [4, 'Diana', 68000],
          ],
        },
        visualResult: {
          tableName: 'Query Result (Sorted)',
          columns: ['name', 'salary'],
          rows: [
            ['Charlie', 91000],
            ['Alice', 85000],
            ['Bob', 72000],
            ['Diana', 68000],
          ],
        },
      },
      {
        title: 'SELECT ... GROUP BY',
        description: 'Groups rows and applies aggregate functions.',
        syntax: 'SELECT col, AGG_FUNC(col2)\nFROM table_name\nGROUP BY col;',
        example: `SELECT department, COUNT(*) AS emp_count, AVG(salary) AS avg_salary
FROM employees
GROUP BY department;`,
        explanation: 'Groups employees by department and shows count and average salary for each.',
        visualBefore: {
          tableName: 'employees',
          columns: ['id', 'name', 'department', 'salary'],
          rows: [
            [1, 'Alice', 'Engineering', 85000],
            [2, 'Bob', 'Marketing', 72000],
            [3, 'Charlie', 'Engineering', 91000],
            [4, 'Diana', 'HR', 68000],
            [5, 'Eve', 'Marketing', 76000],
          ],
        },
        visualResult: {
          tableName: 'Query Result',
          columns: ['department', 'emp_count', 'avg_salary'],
          rows: [
            ['Engineering', 2, 88000],
            ['Marketing', 2, 74000],
            ['HR', 1, 68000],
          ],
        },
      },
      {
        title: 'SELECT ... HAVING',
        description: 'Filters groups after GROUP BY (like WHERE but for aggregates).',
        syntax: 'SELECT col, AGG_FUNC(col2)\nFROM table_name\nGROUP BY col\nHAVING condition;',
        example: `SELECT department, AVG(salary) AS avg_salary
FROM employees
GROUP BY department
HAVING AVG(salary) > 75000;`,
        explanation: 'Shows only departments where the average salary exceeds 75,000.',
        visualBefore: {
          tableName: 'Grouped Data',
          columns: ['department', 'avg_salary'],
          rows: [
            ['Engineering', 88000],
            ['Marketing', 74000],
            ['HR', 68000],
          ],
        },
        visualResult: {
          tableName: 'After HAVING',
          columns: ['department', 'avg_salary'],
          rows: [['Engineering', 88000]],
          highlight: [0],
        },
      },
      {
        title: 'SELECT ... JOIN',
        description: 'Combines rows from two or more tables based on related columns.',
        syntax: 'SELECT a.col, b.col\nFROM table1 a\nINNER JOIN table2 b ON a.id = b.fk_id;',
        example: `SELECT e.name, d.department_name, d.location
FROM employees e
INNER JOIN departments d ON e.dept_id = d.id;`,
        explanation: 'Combines employee names with their department details using the foreign key relationship.',
        visualBefore: {
          tableName: 'employees',
          columns: ['id', 'name', 'dept_id'],
          rows: [
            [1, 'Alice', 10],
            [2, 'Bob', 20],
            [3, 'Charlie', 10],
          ],
        },
        visualResult: {
          tableName: 'JOIN Result',
          columns: ['name', 'department_name', 'location'],
          rows: [
            ['Alice', 'Engineering', 'Floor 3'],
            ['Bob', 'Marketing', 'Floor 1'],
            ['Charlie', 'Engineering', 'Floor 3'],
          ],
          highlight: [0, 1, 2],
        },
      },
      {
        title: 'SELECT ... LEFT JOIN',
        description: 'Returns all rows from the left table and matching rows from the right table.',
        syntax: 'SELECT a.col, b.col\nFROM table1 a\nLEFT JOIN table2 b ON a.id = b.fk_id;',
        example: `SELECT e.name, p.project_name
FROM employees e
LEFT JOIN projects p ON e.id = p.lead_id;`,
        explanation: 'Shows all employees and their projects. Employees without projects show NULL.',
        visualBefore: {
          tableName: 'employees',
          columns: ['id', 'name'],
          rows: [
            [1, 'Alice'],
            [2, 'Bob'],
            [3, 'Charlie'],
          ],
        },
        visualResult: {
          tableName: 'LEFT JOIN Result',
          columns: ['name', 'project_name'],
          rows: [
            ['Alice', 'Project Alpha'],
            ['Bob', null],
            ['Charlie', 'Project Beta'],
          ],
        },
      },
      {
        title: 'SELECT ... DISTINCT',
        description: 'Returns only unique values.',
        syntax: 'SELECT DISTINCT column FROM table_name;',
        example: `SELECT DISTINCT department FROM employees;`,
        explanation: 'Returns each unique department name only once.',
        visualBefore: {
          tableName: 'employees',
          columns: ['id', 'name', 'department'],
          rows: [
            [1, 'Alice', 'Engineering'],
            [2, 'Bob', 'Marketing'],
            [3, 'Charlie', 'Engineering'],
            [4, 'Diana', 'HR'],
            [5, 'Eve', 'Marketing'],
          ],
        },
        visualResult: {
          tableName: 'DISTINCT Result',
          columns: ['department'],
          rows: [['Engineering'], ['Marketing'], ['HR']],
        },
      },
      {
        title: 'SELECT ... LIMIT',
        description: 'Limits the number of rows returned.',
        syntax: 'SELECT * FROM table_name\nLIMIT number;',
        example: `SELECT name, salary FROM employees
ORDER BY salary DESC
LIMIT 3;`,
        explanation: 'Returns only the top 3 highest-paid employees.',
        visualBefore: {
          tableName: 'employees',
          columns: ['name', 'salary'],
          rows: [
            ['Charlie', 91000],
            ['Alice', 85000],
            ['Bob', 72000],
            ['Diana', 68000],
            ['Eve', 76000],
          ],
        },
        visualResult: {
          tableName: 'Top 3 Result',
          columns: ['name', 'salary'],
          rows: [
            ['Charlie', 91000],
            ['Alice', 85000],
            ['Eve', 76000],
          ],
          highlight: [0, 1, 2],
        },
      },
      {
        title: 'Subquery',
        description: 'A query nested inside another query.',
        syntax: 'SELECT * FROM table_name\nWHERE col IN (SELECT col FROM other_table);',
        example: `SELECT name, salary FROM employees
WHERE salary > (
  SELECT AVG(salary) FROM employees
);`,
        explanation: 'Finds employees earning more than the average salary (which is ~79,200).',
        visualBefore: {
          tableName: 'employees',
          columns: ['name', 'salary'],
          rows: [
            ['Alice', 85000],
            ['Bob', 72000],
            ['Charlie', 91000],
            ['Diana', 68000],
            ['Eve', 80000],
          ],
        },
        visualResult: {
          tableName: 'Above Average (AVG = 79,200)',
          columns: ['name', 'salary'],
          rows: [
            ['Alice', 85000],
            ['Charlie', 91000],
            ['Eve', 80000],
          ],
          highlight: [0, 1, 2],
        },
      },
      {
        title: 'UNION',
        description: 'Combines results of two SELECT statements (removes duplicates).',
        syntax: 'SELECT col FROM table1\nUNION\nSELECT col FROM table2;',
        example: `SELECT name FROM employees
UNION
SELECT name FROM contractors;`,
        explanation: 'Combines names from both tables, removing any duplicates.',
        visualBefore: {
          tableName: 'employees + contractors',
          columns: ['employees.name', 'contractors.name'],
          rows: [
            ['Alice', 'Dave'],
            ['Bob', 'Alice'],
            ['Charlie', 'Frank'],
          ],
        },
        visualResult: {
          tableName: 'UNION Result (no duplicates)',
          columns: ['name'],
          rows: [['Alice'], ['Bob'], ['Charlie'], ['Dave'], ['Frank']],
        },
      },
    ],
  },
  {
    id: 'tcl',
    name: 'TCL',
    fullName: 'Transaction Control Language',
    description: 'Commands used to manage transactions — ensuring data integrity by grouping SQL operations.',
    color: '#ef4444',
    gradient: 'from-red-500 to-rose-600',
    icon: '🔄',
    commands: [
      {
        title: 'BEGIN TRANSACTION',
        description: 'Starts a new transaction.',
        syntax: 'BEGIN TRANSACTION;\n-- or simply\nSTART TRANSACTION;',
        example: `START TRANSACTION;

UPDATE accounts SET balance = balance - 500 WHERE id = 1;
UPDATE accounts SET balance = balance + 500 WHERE id = 2;

-- More operations can follow...`,
        explanation: 'Begins a transaction. All subsequent operations are grouped together and can be committed or rolled back as a unit.',
        visualBefore: {
          tableName: 'accounts',
          columns: ['id', 'name', 'balance'],
          rows: [
            [1, 'Alice', 5000],
            [2, 'Bob', 3000],
          ],
        },
        visualAfter: {
          tableName: 'accounts (uncommitted changes)',
          columns: ['id', 'name', 'balance'],
          rows: [
            [1, 'Alice', 4500],
            [2, 'Bob', 3500],
          ],
          highlight: [0, 1],
        },
        note: 'Changes are not yet permanent until COMMIT is called.',
      },
      {
        title: 'COMMIT',
        description: 'Saves all changes made during the current transaction permanently.',
        syntax: 'COMMIT;',
        example: `START TRANSACTION;

UPDATE accounts SET balance = balance - 500 WHERE id = 1;
UPDATE accounts SET balance = balance + 500 WHERE id = 2;

COMMIT;  -- Changes are now permanent!`,
        explanation: 'COMMIT makes all changes in the transaction permanent. Other users can now see the updated data.',
        visualBefore: {
          tableName: 'accounts (before transaction)',
          columns: ['id', 'name', 'balance'],
          rows: [
            [1, 'Alice', 5000],
            [2, 'Bob', 3000],
          ],
        },
        visualAfter: {
          tableName: 'accounts (after COMMIT ✅)',
          columns: ['id', 'name', 'balance'],
          rows: [
            [1, 'Alice', 4500],
            [2, 'Bob', 3500],
          ],
          highlight: [0, 1],
        },
        note: '✅ Changes are now permanent and visible to all users.',
      },
      {
        title: 'ROLLBACK',
        description: 'Undoes all changes made during the current transaction.',
        syntax: 'ROLLBACK;',
        example: `START TRANSACTION;

UPDATE accounts SET balance = balance - 500 WHERE id = 1;
UPDATE accounts SET balance = balance + 500 WHERE id = 2;

-- Oops, something went wrong!
ROLLBACK;  -- Undo everything`,
        explanation: 'ROLLBACK reverses all changes made since the START TRANSACTION. The database returns to its previous state.',
        visualBefore: {
          tableName: 'accounts (during transaction)',
          columns: ['id', 'name', 'balance'],
          rows: [
            [1, 'Alice', 4500],
            [2, 'Bob', 3500],
          ],
          highlight: [0, 1],
        },
        visualAfter: {
          tableName: 'accounts (after ROLLBACK ↩️)',
          columns: ['id', 'name', 'balance'],
          rows: [
            [1, 'Alice', 5000],
            [2, 'Bob', 3000],
          ],
        },
        note: '↩️ All changes are undone. Data is back to its original state.',
      },
      {
        title: 'SAVEPOINT',
        description: 'Creates a savepoint within a transaction to partially rollback to.',
        syntax: 'SAVEPOINT savepoint_name;',
        example: `START TRANSACTION;

INSERT INTO orders VALUES (1, 'Widget', 100);
SAVEPOINT after_first_order;

INSERT INTO orders VALUES (2, 'Gadget', 200);
-- Oops, second order is wrong
ROLLBACK TO after_first_order;

COMMIT;  -- Only first order is saved`,
        explanation: 'SAVEPOINT creates a checkpoint. You can roll back to it without undoing the entire transaction.',
        visualBefore: {
          tableName: 'orders (at savepoint)',
          columns: ['id', 'product', 'amount'],
          rows: [
            [1, 'Widget', 100],
            [2, 'Gadget', 200],
          ],
          highlight: [1],
        },
        visualAfter: {
          tableName: 'orders (after ROLLBACK TO + COMMIT)',
          columns: ['id', 'product', 'amount'],
          rows: [[1, 'Widget', 100]],
        },
        note: 'Only the first order survives. The second was rolled back to the savepoint.',
      },
      {
        title: 'SET TRANSACTION',
        description: 'Sets properties for the current transaction.',
        syntax: 'SET TRANSACTION ISOLATION LEVEL level;',
        example: `SET TRANSACTION ISOLATION LEVEL SERIALIZABLE;

START TRANSACTION;
SELECT * FROM accounts WHERE id = 1;
-- This runs at the highest isolation level
COMMIT;`,
        explanation: 'Sets the isolation level which controls how transactions interact with each other.',
        visualAfter: {
          tableName: 'Isolation Levels',
          columns: ['Level', 'Dirty Read', 'Non-Repeatable', 'Phantom'],
          rows: [
            ['READ UNCOMMITTED', '✅ Yes', '✅ Yes', '✅ Yes'],
            ['READ COMMITTED', '❌ No', '✅ Yes', '✅ Yes'],
            ['REPEATABLE READ', '❌ No', '❌ No', '✅ Yes'],
            ['SERIALIZABLE', '❌ No', '❌ No', '❌ No'],
          ],
          highlight: [3],
        },
      },
    ],
  },
  {
    id: 'dcl',
    name: 'DCL',
    fullName: 'Data Control Language',
    description: 'Commands used to control access and permissions on database objects.',
    color: '#8b5cf6',
    gradient: 'from-violet-500 to-purple-600',
    icon: '🔐',
    commands: [
      {
        title: 'GRANT',
        description: 'Gives specific privileges to a user or role.',
        syntax: 'GRANT privilege ON object TO user;',
        example: `GRANT SELECT, INSERT ON employees TO 'analyst'@'localhost';`,
        explanation: 'Gives the "analyst" user permission to read (SELECT) and add (INSERT) data in the employees table.',
        visualAfter: {
          tableName: 'Permissions for "analyst"',
          columns: ['Table', 'SELECT', 'INSERT', 'UPDATE', 'DELETE'],
          rows: [['employees', '✅', '✅', '❌', '❌']],
          highlight: [0],
        },
      },
      {
        title: 'GRANT ALL PRIVILEGES',
        description: 'Gives all privileges on a database object.',
        syntax: 'GRANT ALL PRIVILEGES ON database.* TO user;',
        example: `GRANT ALL PRIVILEGES ON company_db.* TO 'admin'@'localhost';`,
        explanation: 'Gives the "admin" user full access to all tables in the company_db database.',
        visualAfter: {
          tableName: 'Permissions for "admin"',
          columns: ['Database', 'SELECT', 'INSERT', 'UPDATE', 'DELETE', 'CREATE', 'DROP'],
          rows: [['company_db.*', '✅', '✅', '✅', '✅', '✅', '✅']],
          highlight: [0],
        },
      },
      {
        title: 'REVOKE',
        description: 'Removes specific privileges from a user.',
        syntax: 'REVOKE privilege ON object FROM user;',
        example: `REVOKE INSERT ON employees FROM 'analyst'@'localhost';`,
        explanation: 'Removes the INSERT permission from the "analyst" user on the employees table.',
        visualBefore: {
          tableName: 'Permissions for "analyst"',
          columns: ['Table', 'SELECT', 'INSERT', 'UPDATE', 'DELETE'],
          rows: [['employees', '✅', '✅', '❌', '❌']],
        },
        visualAfter: {
          tableName: 'Permissions for "analyst"',
          columns: ['Table', 'SELECT', 'INSERT', 'UPDATE', 'DELETE'],
          rows: [['employees', '✅', '❌', '❌', '❌']],
          highlight: [0],
        },
        note: 'The analyst can now only read data, not add new records.',
      },
      {
        title: 'CREATE USER',
        description: 'Creates a new database user account.',
        syntax: "CREATE USER 'username'@'host' IDENTIFIED BY 'password';",
        example: `CREATE USER 'new_analyst'@'localhost'
IDENTIFIED BY 'SecurePass123!';`,
        explanation: 'Creates a new user "new_analyst" who can connect from localhost with the specified password.',
        visualAfter: {
          tableName: 'Database Users',
          columns: ['Username', 'Host', 'Status'],
          rows: [
            ['root', 'localhost', 'Active'],
            ['admin', 'localhost', 'Active'],
            ['new_analyst', 'localhost', '✨ New'],
          ],
          added: [2],
        },
      },
      {
        title: 'GRANT with GRANT OPTION',
        description: 'Allows a user to grant their privileges to other users.',
        syntax: 'GRANT privilege ON object TO user\nWITH GRANT OPTION;',
        example: `GRANT SELECT ON employees TO 'manager'@'localhost'
WITH GRANT OPTION;`,
        explanation: 'The manager can now not only SELECT from employees but also grant SELECT permission to other users.',
        visualAfter: {
          tableName: 'Permissions for "manager"',
          columns: ['Table', 'SELECT', 'Can Grant?'],
          rows: [['employees', '✅', '✅ Yes']],
          highlight: [0],
        },
        note: 'WITH GRANT OPTION allows privilege delegation — use with caution!',
      },
      {
        title: 'REVOKE ALL',
        description: 'Removes all privileges from a user.',
        syntax: 'REVOKE ALL PRIVILEGES ON object FROM user;',
        example: `REVOKE ALL PRIVILEGES ON company_db.*
FROM 'former_employee'@'localhost';`,
        explanation: 'Removes all access from a user, typically done when someone leaves the organization.',
        visualBefore: {
          tableName: 'Permissions for "former_employee"',
          columns: ['Database', 'SELECT', 'INSERT', 'UPDATE', 'DELETE'],
          rows: [['company_db.*', '✅', '✅', '✅', '✅']],
        },
        visualAfter: {
          tableName: 'Permissions for "former_employee"',
          columns: ['Database', 'SELECT', 'INSERT', 'UPDATE', 'DELETE'],
          rows: [['company_db.*', '❌', '❌', '❌', '❌']],
        },
      },
    ],
  },
];
