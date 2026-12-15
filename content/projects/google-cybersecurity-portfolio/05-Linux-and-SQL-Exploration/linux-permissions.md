# 🔐 Linux File Permissions & Access Control Audit

**Course:** Tools of the Trade: Linux and SQL (Google Cybersecurity Certificate)  
**Environment:** Linux Bash Shell (`/home/researcher2/projects`)  
**Focus:** Least-Privilege Access Control, File System Hardening, `ls`, `chmod`
**Owner:** Mohamed Aymen CHENNOUFI

---

## 🎯 Project Description

As a security professional supporting the research team at a large organization, I audited and updated file and directory permissions in the `/home/researcher2/projects` directory to enforce least-privilege access controls. Using Linux commands in the Bash shell, I inspected existing permissions across standard files, hidden files, and subdirectories to identify unauthorized read, write, or execute access. I then used `chmod` to align permissions with organizational security policies and protect sensitive research data from unauthorized viewing or modification.

---

## 🔍 1. Check File and Directory Details

To inspect the permissions for all files and subdirectories inside `/home/researcher2/projects`, including hidden files, I navigated to the directory and executed:

```bash
ls -la
```

* **Command Breakdown:**
  * `ls` lists the contents of the current directory.
  * `-l` displays results in long listing format, showing file type, the 10-character permissions string, owner, group, file size, modification timestamp, and filename.
  * `-a` displays all entries, including hidden files and directories that begin with a leading period (`.`), such as `.project_x.txt`.

### Initial Permissions Audit (`/home/researcher2/projects`)

| Item Name | Entry Type | 10-Character String | User (Owner) | Group | Other | Compliance Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `project_k.txt` | Regular file | `-rw-rw-rw-` | read, write | read, write | read, write | ❌ Non-compliant (`other` has write access) |
| `project_m.txt` | Regular file | `-rw-r-----` | read, write | read | none | ✅ Compliant |
| `project_r.txt` | Regular file | `-rw-rw-r--` | read, write | read, write | read | ✅ Compliant |
| `project_t.txt` | Regular file | `-rw-rw-r--` | read, write | read, write | read | ✅ Compliant |
| `.project_x.txt` | Hidden file | `-rw--w----` | read, write | write | none | ❌ Non-compliant (archived file writable; group lacks read) |
| `drafts` | Subdirectory | `drwx--x---` | read, write, execute | execute | none | ❌ Non-compliant (group can traverse directory) |

### Terminal Output

```text
drwxr-xr-x 3 researcher2 researcher2 4096 Oct 12 10:15 .
drwxr-xr-x 5 researcher2 researcher2 4096 Oct 12 10:10 ..
drwx--x--- 2 researcher2 researcher2 4096 Oct 12 10:15 drafts
-rw-rw-rw- 1 researcher2 researcher2  512 Oct 12 10:12 project_k.txt
-rw-r----- 1 researcher2 researcher2  480 Oct 12 10:12 project_m.txt
-rw-rw-r-- 1 researcher2 researcher2  610 Oct 12 10:13 project_r.txt
-rw-rw-r-- 1 researcher2 researcher2  590 Oct 12 10:13 project_t.txt
-rw--w---- 1 researcher2 researcher2  320 Oct 12 10:14 .project_x.txt
```

---

## 🧬 2. Describe the Permissions String

In Linux, the 10-character permissions string identifies the entry's file type and defines which actions—**read (`r`)**, **write (`w`)**, and **execute (`x`)**—are permitted for three user classes: the file owner (**user**), the owning **group**, and all **other** users on the system. A hyphen (`-`) in any permission position indicates that the specific permission is not granted.

### Character-by-Character Breakdown (`-rw-rw-rw-` on `project_k.txt`)

| Position | Character | Identity / Scope | Meaning |
| :--- | :--- | :--- | :--- |
| **1** | `-` | Entry Type | Regular file (`d` indicates a directory, as seen in `drwx--x---` for `drafts`). |
| **2** | `r` | User (Owner) | Read permission is granted. |
| **3** | `w` | User (Owner) | Write permission is granted. |
| **4** | `-` | User (Owner) | Execute permission is denied. |
| **5** | `r` | Group | Read permission is granted. |
| **6** | `w` | Group | Write permission is granted. |
| **7** | `-` | Group | Execute permission is denied. |
| **8** | `r` | Other | Read permission is granted. |
| **9** | `w` | Other | Write permission is granted. |
| **10** | `-` | Other | Execute permission is denied. |

---

## 🛠️ 3. Remediation & Permission Hardening Analysis

### 1. Change File Permissions (`project_k.txt`)

```bash
chmod o-w project_k.txt
```

* **Policy Requirement:** Organizational security policy does not allow `other` users to have write access to any files. Reviewing the initial audit revealed that `project_k.txt` (`-rw-rw-rw-`) granted write (`w`) access to others.
* **Action & Syntax:** `chmod` (change mode) modifies access permissions on files and directories. The argument `o-w` targets the `other` user class (`o`) and subtracts (`-`) write permission (`w`). *(Alternatively, numeric notation `chmod 664 project_k.txt` achieves the same result.)*
* **Command Output & Verification:** The `chmod` command produces no output in the Bash shell when it executes successfully. Running `ls -l project_k.txt` afterward confirmed that the permissions string updated from `-rw-rw-rw-` to `-rw-rw-r--`, removing write access for other users while preserving read and write permissions for the owner and group.

### 2. Change File Permissions on a Hidden File (`.project_x.txt`)

```bash
chmod u-w,g-w,g+r .project_x.txt
```

* **Policy Requirement:** Because `.project_x.txt` is archived by the research team, it is stored as a hidden file (prefixed with a leading dot `.`) and must not have write permissions for anyone, while both the user and group should be able to read it (`-r--r-----`).
* **Action & Syntax:** Including the leading period in `.project_x.txt` targets the hidden file directly. The symbolic flags remove write permission from the user (`u-w`) and group (`g-w`), and grant read permission to the group (`g+r`). *(Alternatively, `chmod u=r,g=r,o= .project_x.txt` or `chmod 440 .project_x.txt` sets the exact same permissions.)*
* **Command Output & Verification:** The `chmod` command returned no output upon completion. Verifying with `ls -la` confirmed that `.project_x.txt` updated from `-rw--w----` to `-r--r-----`, preventing accidental or unauthorized edits while allowing the user and group to read the archived file.

### 3. Change Directory Permissions (`drafts`)

```bash
chmod g-x drafts
```

* **Policy Requirement:** The files and subdirectories inside `/home/researcher2/projects` belong to the `researcher2` user, and only `researcher2` should be allowed to access the `drafts` directory and its contents (`drwx------`).
* **Action & Syntax:** On Linux directories, execute (`x`) permission controls the ability to traverse (`cd` into) and access the directory's contents. Initially, `drafts` had permissions `drwx--x---`, allowing group members to enter the directory. Running `chmod g-x drafts` removes execute permission from the group. *(Alternatively, numeric notation `chmod 700 drafts` achieves the same configuration.)*
* **Command Output & Verification:** The `chmod` command produced no output, indicating success. Running `ls -ld drafts` (or `ls -la`) confirmed that the permissions string changed from `drwx--x---` to `drwx------`, ensuring only `researcher2` can read, write, or enter the `drafts` directory.

---

## 📊 Before & After Remediation Summary

| Target | Initial Permissions | Command Executed | Updated Permissions | Security Impact |
| :--- | :--- | :--- | :--- | :--- |
| `project_k.txt` | `-rw-rw-rw-` | `chmod o-w project_k.txt` | `-rw-rw-r--` | Removed unauthorized write access for other users |
| `.project_x.txt` | `-rw--w----` | `chmod u-w,g-w,g+r .project_x.txt` | `-r--r-----` | Enforced read-only integrity on archived hidden file |
| `drafts/` | `drwx--x---` | `chmod g-x drafts` | `drwx------` | Restricted directory access exclusively to `researcher2` |

---

## 📋 Summary

In this activity, I audited the `/home/researcher2/projects` directory using `ls -la` to examine the 10-character permission strings across all standard files, hidden files, and subdirectories. Using `chmod`, I remediated three access-control issues: removing public write access from `project_k.txt` (`chmod o-w project_k.txt`), setting the archived hidden file `.project_x.txt` to read-only for the user and group (`chmod u-w,g-w,g+r .project_x.txt`), and revoking group traversal access to the `drafts` directory (`chmod g-x drafts`). Together, these updates enforce the principle of least privilege for the research team and safeguard sensitive project data from unauthorized viewing or modification.
