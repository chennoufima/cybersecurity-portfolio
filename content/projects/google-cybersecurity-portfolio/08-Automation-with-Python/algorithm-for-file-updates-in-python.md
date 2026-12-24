---
title: "Python Automation: Updating Access Control Lists (ACL)"
date: "2026-12-24"
category: "Python Automation & Access Control"
tags:
  - Python
  - Cybersecurity Automation
  - Access Control
  - File Handling
  - Least Privilege
author: "Mohamed Aymen Chennoufi"
---

# Python Automation: Updating Access Control Lists (ACL)
**Analyst:** Mohamed Aymen Chennoufi  
**Course:** Google Cybersecurity Professional Certificate — Automate Cybersecurity Tasks with Python  
**Repository:** [chennoufima.github.io/cybersecurity-portfolio](https://chennoufima.github.io/cybersecurity-portfolio/#projects)

---

## 📝 Project Description

As a security professional at a health care company, I developed a Python script to automate the management of an "allow list" (`allow_list.txt`) for restricted network assets containing personal patient records. Access to the restricted subnetwork is controlled by employee IP addresses, and revoked addresses are tracked in a separate `remove_list`. The goal was to create an efficient, repeatable process for removing unauthorized IP addresses from the security file, ensuring that the organization's access controls remain up-to-date and consistently enforce least privilege without manual intervention.

---

## ⚙️ The Automation Logic

The script follows a structured algorithm to manage the `allow_list.txt` file:

1. **Open the file** containing the current allow list using a `with` statement and `open()` in read mode (`"r"`).
2. **Read the content** with `.read()` and convert it into a string stored in `ip_addresses`.
3. **Convert the string into a list** using `.split()` for easier element-level manipulation.
4. **Iterate through the remove list** with a `for` loop (`for element in remove_list:`) to identify IPs that no longer belong.
5. **Update the list** by checking membership (`if element in ip_addresses:`) and removing matching IPs using `.remove(element)`. *(This works safely because there are no duplicate IP addresses in the `ip_addresses` list.)*
6. **Overwrite the original file** by converting the revised list back into a newline-separated string with `"\n".join(ip_addresses)`, reopening `allow_list.txt` in write mode (`"w"`), and saving it with `.write()`.

---

## 🐍 The Python Script

```python
# Assign the file name to a variable
import_file = "allow_list.txt"

# List of IP addresses that should no longer have access
remove_list = ["192.168.97.225", "192.168.158.170", "192.168.201.40", "192.168.58.92"]

# Open the file and read its initial contents
with open(import_file, "r") as file:
    ip_addresses = file.read()

# Convert the string of IPs into a list
ip_addresses = ip_addresses.split()

# Iterate through the remove_list to update the allow list
for element in remove_list:
    if element in ip_addresses:
        ip_addresses.remove(element)

# Convert the list back into a string with new lines
ip_addresses = "\n".join(ip_addresses)

# Overwrite the file with the updated IP list
with open(import_file, "w") as file:
    file.write(ip_addresses)

print("Access Control List updated successfully.")
```

---

## 🔍 Step-by-Step Breakdown & Code Explanations

### 1. Open the File That Contains the Allow List
```python
import_file = "allow_list.txt"

with open(import_file, "r") as file:
```
![Task 2 - Open the allow list file](./images/task2-open-file.png)

* `import_file = "allow_list.txt"`: Stores the file path as a string so the algorithm remains reusable.
* `with`: Automatically closes the file once the indented block finishes, preventing resource leaks or corruption.
* `open(import_file, "r")`: Opens the file in read-only mode (`"r"`).
* `as file`: Assigns the opened file object to the temporary variable `file`.

### 2. Read the File Contents
```python
    ip_addresses = file.read()
```
![Task 3 - Read the file contents](./images/task3-read-file.png)

* `.read()`: Reads the entire content of `file` and returns it as a single string.
* `ip_addresses`: Stores the returned string for processing after the `with` block closes.

### 3. Convert the String into a List
```python
ip_addresses = ip_addresses.split()
```
![Task 4 - Convert string into a list](./images/task4-split-string.png)

* `.split()`: Splits the string on whitespace (spaces, tabs, newlines) and returns a list where each IP address is a separate element, converting `ip_addresses` from `str` to `list`.

### 4. Iterate Through the Remove List
```python
for element in remove_list:
```
![Task 5 - Iterate through the remove list](./images/task5-for-loop.png)

* `for element in remove_list:`: Iterates over every revoked IP address in `remove_list`, assigning the current item to the loop variable `element`.

### 5. Remove IP Addresses That Are on the Remove List
```python
    if element in ip_addresses:
        ip_addresses.remove(element)
```
![Task 6 - Remove unauthorized IP addresses](./images/task6-remove-ip.png)

* `if element in ip_addresses:`: Verifies membership before removal to avoid a `ValueError` if an IP is not present.
* `.remove(element)`: Deletes the matching IP address from `ip_addresses`. Applying `.remove()` in this way is possible because there are no duplicates in the `ip_addresses` list.

### 6. Update the File with the Revised List of IP Addresses
```python
ip_addresses = "\n".join(ip_addresses)

with open(import_file, "w") as file:
    file.write(ip_addresses)
```
![Task 7 - Rewrite the allow list file](./images/task7-update-file.png)

* `"\n".join(ip_addresses)`: Joins list elements back into a single string, separating each IP address with a newline character (`\n`).
* `with open(import_file, "w") as file:`: Reopens `allow_list.txt` in write mode (`"w"`), clearing the previous contents.
* `file.write(ip_addresses)`: Writes the sanitized list back to the file, completing the update.

---

## ✅ Summary

I created a Python algorithm that automates the removal of unauthorized IP addresses from `allow_list.txt` to protect sensitive patient records. The workflow opens the file in read mode (`"r"`) using a `with` statement and `open()`, reads its contents into a string with `.read()`, and converts that string into a list via `.split()`. Next, a `for` loop iterates through `remove_list`, using an `if` conditional and `.remove()` to eliminate matching unauthorized entries from `ip_addresses`. Finally, the algorithm rejoins the cleaned list with `"\n".join()` and overwrites the original file using a second `with` statement in write mode (`"w"`) along with `.write()`. By automating this access control task, organizations minimize manual errors, maintain accurate allow lists, and consistently enforce least-privilege network access.
