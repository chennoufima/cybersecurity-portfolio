---
title: "Algorithm for file updates in Python"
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

# Algorithm for file updates in Python

**Analyst:** Mohamed Aymen Chennoufi  
**Course:** Google Cybersecurity Professional Certificate — Automate Cybersecurity Tasks with Python  
**Repository:** [chennoufima.github.io/cybersecurity-portfolio](https://chennoufima.github.io/cybersecurity-portfolio/#projects)

---

## Project description

As a security professional at a health care company, I am responsible for regularly updating a file that controls which employees can access restricted content, specifically personal patient records. Employee access to the restricted subnetwork is managed through an IP address allow list stored in a text file called `allow_list.txt`. Whenever access must be revoked, those IP addresses are listed in a separate `remove_list`. To replace error-prone manual updates and maintain least-privilege access, I built a Python algorithm that opens `allow_list.txt`, reads and parses its contents, removes any IP addresses found on `remove_list`, and writes the revised allow list back to the file.

---

## Open the file that contains the allow list

To start, I assign the filename `"allow_list.txt"` to the `import_file` variable so it can be referenced consistently throughout the script. I then use a `with` statement alongside the `open()` function in read mode (`"r"`) to open the file safely and assign the file object to the variable `file`.

```python
import_file = "allow_list.txt"

with open(import_file, "r") as file:
```

> **Note for screenshots:** Insert a screenshot of your **Task 2 code cell only** (not the markdown directions) here:  
> `![Task 2 - Open the file that contains the allow list](./images/task2-open-file.png)`

**Syntax, functions, and keywords:**
* `import_file = "allow_list.txt"`: Assigns the string containing the file name to the `import_file` variable.
* `with`: A keyword that manages the file resource and automatically closes it as soon as the indented block finishes executing, helping prevent errors and resource leaks.
* `open(import_file, "r")`: Calls the `open()` function with two arguments—the file name variable (`import_file`) and `"r"` to specify read-only mode.
* `as file`: Assigns the opened file object to the variable `file` while working inside the `with` statement.

---

## Read the file contents

Inside the `with` statement, I use the `.read()` method on `file` to convert the entire contents of `allow_list.txt` into a single string and store it in the variable `ip_addresses`.

```python
    ip_addresses = file.read()
```

> **Note for screenshots:** Insert a screenshot of your **Task 3 code cell only** here:  
> `![Task 3 - Read the file contents](./images/task3-read-file.png)`

**Syntax, functions, and keywords:**
* `.read()`: A method applied to the `file` object that extracts all text from the file and returns it as a string.
* `ip_addresses`: Stores the returned string so it can be modified after the `with` block closes the file.

---

## Convert the string into a list

In order to remove individual IP addresses from the allow list, they need to be stored as separate elements in a list rather than in a single string. I apply the `.split()` method to `ip_addresses` and reassign the resulting list back to `ip_addresses`.

```python
ip_addresses = ip_addresses.split()
```

> **Note for screenshots:** Insert a screenshot of your **Task 4 code cell only** here:  
> `![Task 4 - Convert the string into a list](./images/task4-split-string.png)`

**Syntax, functions, and keywords:**
* `.split()`: A string method that, when called with no arguments, splits the string at whitespace characters (spaces, tabs, and newlines) and returns a list of substrings, turning each IP address into its own list element.
* `ip_addresses = ...`: Reassigns the variable from a string (`str`) to a list (`list`) so individual IP addresses can be evaluated and removed.

---

## Iterate through the remove list

A second list named `remove_list` holds all IP addresses that must be removed from `ip_addresses`. To check each address on `remove_list`, I set up a `for` loop header using `element` as the loop variable.

```python
for element in remove_list:
```

> **Note for screenshots:** Insert a screenshot of your **Task 5 code cell only** here:  
> `![Task 5 - Iterate through the remove list](./images/task5-for-loop.png)`

**Syntax, functions, and keywords:**
* `for`: A keyword that starts an iterative statement, repeating the indented loop body once for each item in a sequence.
* `element`: The loop variable that holds the current IP address from `remove_list` during each iteration.
* `in remove_list:`: Specifies the iterable list to step through, followed by a colon (`:`) to open the loop body.

---

## Remove IP addresses that are on the remove list

Inside the `for` loop, I add an `if` conditional statement to verify whether `element` is present in `ip_addresses`. When it is, I apply the `.remove()` method to `ip_addresses` to delete that IP address.

```python
    if element in ip_addresses:
        ip_addresses.remove(element)
```

> **Note for screenshots:** Insert a screenshot of your **Task 6 code cell only** here:  
> `![Task 6 - Remove IP addresses that are on the remove list](./images/task6-remove-ip.png)`

**Syntax, functions, and keywords:**
* `if element in ip_addresses:`: Evaluates whether the current `element` from `remove_list` exists in `ip_addresses` before trying to delete it, which prevents Python from raising a `ValueError` if an address is missing.
* `.remove(element)`: A list method that deletes the specified value from `ip_addresses`. Applying the `.remove()` method in this way is possible because there are no duplicates in the `ip_addresses` list.

---

## Update the file with the revised list of IP addresses

After removing the unauthorized IP addresses from `ip_addresses`, I convert the list back into a string using `.join()` applied to `"\n"` so that each IP address is placed on its own new line. I then use a second `with` statement with `open(import_file, "w")` and the `.write()` method to overwrite `allow_list.txt` with the updated string.

```python
ip_addresses = "\n".join(ip_addresses)

with open(import_file, "w") as file:
    file.write(ip_addresses)
```

> **Note for screenshots:** Insert a screenshot of your **Task 7 code cell only** here:  
> `![Task 7 - Update the file with the revised list of IP addresses](./images/task7-update-file.png)`

**Syntax, functions, and keywords:**
* `"\n".join(ip_addresses)`: Joins every element in the `ip_addresses` list into a single string, inserting a newline character (`\n`) between elements to preserve the line-by-line file layout.
* `with open(import_file, "w") as file:`: Opens the file assigned to `import_file` in write mode (`"w"`), clearing its existing contents so it can be replaced safely.
* `file.write(ip_addresses)`: Writes the revised `ip_addresses` string to `allow_list.txt`, completing the update.

---

## Complete Algorithm (Tasks 2–7 Combined)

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

## Summary

I created a Python algorithm that automates updating `allow_list.txt` by removing unauthorized IP addresses to protect personal patient records. The script starts by opening the file in read mode (`"r"`) with a `with` statement and the `open()` function, extracting its contents into a string via `.read()`, and converting that string into a list using `.split()`. Next, a `for` loop iterates through every IP address in `remove_list`, using an `if` conditional and the `.remove()` method to delete matching addresses from `ip_addresses`. Finally, the algorithm converts the revised list back into a newline-separated string with `"\n".join()` and overwrites `allow_list.txt` using a second `with` statement in write mode (`"w"`) together with `.write()`. Automating this workflow reduces manual errors, keeps access control lists accurate, and consistently enforces least-privilege access.
