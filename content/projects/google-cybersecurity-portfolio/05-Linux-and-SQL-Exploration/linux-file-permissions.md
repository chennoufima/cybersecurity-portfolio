# 🗄️ Apply Filters to SQL Queries: Security Investigation & Asset Auditing

**Course:** Tools of the Trade: Linux and SQL (Google Cybersecurity Certificate)  
**Environment:** MariaDB / SQL Shell (`organization` database)  
**Tables Queried:** `log_in_attempts`, `employees`  
**Focus:** Threat Hunting, Log Filtering, Patch Management Auditing (`SELECT`, `WHERE`, `AND`, `OR`, `NOT`, `LIKE`)

---

## 🎯 Project Description

As a security professional at a large organization, I investigated potential security incidents involving suspicious login activity and identified employee workstations requiring critical security updates. Using SQL queries in the MariaDB shell, I filtered records across the `log_in_attempts` and `employees` tables using logical operators (`AND`, `OR`, `NOT`) and pattern matching (`LIKE` with the `%` wildcard). These targeted queries isolated after-hours failed logins, date-specific authentication events, foreign login attempts, and department-specific machines to support incident response and system hardening.

---

## 🗂️ Database Schema Overview

The investigation targeted two tables inside the `organization` database:

* **`log_in_attempts`**: Records authentication events (`event_id`, `username`, `login_date`, `login_time`, `country`, `ip_address`, `success`).
* **`employees`**: Tracks personnel and assigned endpoints (`employee_id`, `device_id`, `username`, `department`, `office`).

---

## 🔍 1. Retrieve After Hours Failed Login Attempts

To investigate a potential security incident occurring outside normal business hours, I queried the `log_in_attempts` table to identify all failed authentication attempts recorded after `18:00`:

```sql
SELECT *
FROM log_in_attempts
WHERE login_time > '18:00:00' AND success = FALSE;
```

* **Query Breakdown:**
  * `SELECT *` retrieves all columns from the matching rows to provide full context (`event_id`, `username`, `login_date`, `login_time`, `country`, `ip_address`, and `success`).
  * `FROM log_in_attempts` specifies the authentication log table.
  * `WHERE login_time > '18:00:00'` filters for timestamps occurring strictly after 6:00 PM (18:00).
  * `AND` combines two mandatory conditions so only records meeting **both** criteria are returned.
  * `success = FALSE` (or `success = 0`) filters specifically for failed login attempts.

---

## 📅 2. Retrieve Login Attempts on Specific Dates

To investigate a suspicious event that occurred on `2022-05-09`, I reviewed all login attempts recorded on that date as well as the preceding day (`2022-05-08`) to establish a timeline of activity:

```sql
SELECT *
FROM log_in_attempts
WHERE login_date = '2022-05-09' OR login_date = '2022-05-08';
```

* **Query Breakdown:**
  * `WHERE login_date = '2022-05-09' OR login_date = '2022-05-08'` filters records by matching exact `YYYY-MM-DD` date strings in the `login_date` column.
  * `OR` ensures that a record is returned if **either** date condition evaluates to true, capturing all successful and failed login activity across both days. *(Alternatively, `WHERE login_date IN ('2022-05-08', '2022-05-09')` produces the same result.)*

---

## 🌍 3. Retrieve Login Attempts Outside of Mexico

After the security team confirmed that suspicious login activity did not originate in Mexico, I filtered the `log_in_attempts` table to isolate all authentication attempts originating from other countries:

```sql
SELECT *
FROM log_in_attempts
WHERE NOT country LIKE 'MEX%';
```

* **Query Breakdown:**
  * `LIKE 'MEX%'` searches for a text pattern in the `country` column. The `%` wildcard represents zero or more trailing characters, matching both `MEX` and `MEXICO` stored in the dataset.
  * `NOT` negates the pattern match, excluding all records where the country starts with `MEX` and returning only login attempts that occurred outside of Mexico. *(Alternatively, `WHERE country NOT LIKE 'MEX%'` achieves the identical output.)*

---

## 🏢 4. Retrieve Employees in Marketing (East Building)

To support targeted security updates on workstations in the Marketing department located specifically within the East building, I queried the `employees` table:

```sql
SELECT *
FROM employees
WHERE department = 'Marketing' AND office LIKE 'East%';
```

* **Query Breakdown:**
  * `FROM employees` targets the employee and device inventory table.
  * `department = 'Marketing'` restricts results to personnel assigned to the Marketing department.
  * `AND` requires both the department and office location filters to be satisfied simultaneously.
  * `office LIKE 'East%'` uses the `%` wildcard to match any office identifier beginning with `East` (such as `East-170` and `East-320`), excluding offices in other buildings (such as `North-434`).

---

## 💼 5. Retrieve Employees in Finance or Sales

To prepare a separate security patch rollout for personnel working in either the Sales or Finance departments, I queried the `employees` table using the `OR` operator:

```sql
SELECT *
FROM employees
WHERE department = 'Sales' OR department = 'Finance';
```

* **Query Breakdown:**
  * `WHERE department = 'Sales' OR department = 'Finance'` evaluates each employee record against two mutually exclusive department values.
  * Using `OR` retrieves all employees belonging to **either** department so every assigned `device_id` in Sales and Finance is included in the update scope.

---

## 🖥️ 6. Retrieve All Employees Not in IT

Because workstations in the Information Technology department had already been patched, I queried the `employees` table to identify all employees across every other department who still required the update:

```sql
SELECT *
FROM employees
WHERE NOT department = 'Information Technology';
```

* **Query Breakdown:**
  * `WHERE NOT department = 'Information Technology'` uses the `NOT` operator to exclude all records where the `department` column equals `Information Technology`.
  * This returns every remaining employee and `device_id` across all other departments requiring the security update. *(Alternatively, `WHERE department != 'Information Technology'` produces the same result.)*

---

## 📊 Query Summary Matrix

| Investigation / Task | Target Table | Key SQL Operators | Filter Condition | Security Objective |
| :--- | :--- | :--- | :--- | :--- |
| **After-hours failed logins** | `log_in_attempts` | `WHERE`, `>`, `AND`, `=` | `login_time > '18:00:00' AND success = FALSE` | Detect potential off-hours brute-force or unauthorized access |
| **Incident timeline dates** | `log_in_attempts` | `WHERE`, `=`, `OR` | `login_date = '2022-05-09' OR login_date = '2022-05-08'` | Review all authentication events surrounding the May 9 anomaly |
| **Non-Mexico login activity** | `log_in_attempts` | `WHERE`, `NOT`, `LIKE`, `%` | `NOT country LIKE 'MEX%'` | Isolate external/foreign login attempts (`MEX` / `MEXICO` excluded) |
| **Marketing East offices** | `employees` | `WHERE`, `=`, `AND`, `LIKE`, `%` | `department = 'Marketing' AND office LIKE 'East%'` | Scope workstation patching for Marketing teams in East building |
| **Sales & Finance staff** | `employees` | `WHERE`, `=`, `OR` | `department = 'Sales' OR department = 'Finance'` | Identify devices across Sales and Finance for scheduled updates |
| **Non-IT departments** | `employees` | `WHERE`, `NOT`, `=` | `NOT department = 'Information Technology'` | Target all remaining unpatched departments outside IT |

---

## 📋 Summary

In this activity, I used SQL filtering techniques in MariaDB to investigate suspicious login behavior in `log_in_attempts` and scope endpoint updates in `employees`. By combining comparison operators with `AND`, `OR`, `NOT`, and `LIKE` pattern matching (`%`), I isolated after-hours failed logins, activity surrounding `2022-05-09`, non-Mexico login origins, and specific departmental workstation groups. Together, these queries demonstrate how structured database filtering accelerates security incident triage and ensures accurate patch management across organizational assets.
