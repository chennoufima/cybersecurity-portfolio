---
title: "Algorithm for File Updates in Python"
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

# Algorithm for File Updates in Python

**Author:** Mohamed Aymen Chennoufi  
**Course:** Google Cybersecurity Professional Certificate — Automate Cybersecurity Tasks with Python  
**Repository:** [chennoufima.github.io/cybersecurity-portfolio](https://chennoufima.github.io/cybersecurity-portfolio/#projects)

---

## Project Description

As a security professional at a health care company, I am responsible for maintaining the list of employees authorized to access restricted content, specifically personal patient records. Access to the restricted subnetwork is controlled via an IP address allow list stored in a text file (`allow_list.txt`). Whenever employees leave the project or change roles, their IP addresses are placed on a separate remove list (`remove_list`). To eliminate manual errors and enforce the principle of least privilege, I developed an automated Python algorithm that opens the allow list, parses its contents, compares them against the remove list, deletes any revoked IP addresses, and writes the updated list back to the file.

---

## Open the File That Contains the Allow List

To begin, I assign the name of the allow list file (`"allow_list.txt"`) to the variable `import_file`. Next, I use a `with` statement combined with the `open()` function to open the file securely and assign it to the temporary variable `file`.

```python
# Assign `import_file` to the name of the file
import_file = "allow_list.txt"

# Build `with` statement to read in the initial contents of the file
with open(import_file, "r") as file:
```

![Task 2 - Open the allow list file](./images/task2-open-file.png)

**Code Explanation:**
* `import_file = "allow_list.txt"`: Stores the file path as a string so the algorithm remains reusable and easy to update.
* `with`: A Python keyword used for resource management. It ensures that the file is automatically closed as soon as the indented block finishes executing, preventing memory leaks or file corruption.
* `open(import_file, "r")`: The `open()` function takes two arguments here: the file variable (`import_file`) and the mode (`"r"` for read-only).
* `as file`: Assigns the opened file object to the variable `file` for use inside the `with` block.

---

## Read the File Contents

Inside the `with` statement, I extract the contents of the opened file as a single string using the `.read()` method and store that string in the `ip_addresses` variable.

```python
# Read in the initial contents of the file
ip_addresses = file.read()
```

![Task 3 - Read the file contents](./images/task3-read-file.png)

**Code Explanation:**
* `.read()`: A built-in file method that reads the entire content of `file` and returns it as a string.
* `ip_addresses`: Stores the returned string so it can be processed and manipulated even after the `with` block closes the file.

---

## Convert the String into a List

Because strings are immutable and difficult to filter item by item, I convert the `ip_addresses` string into a Python list using the `.split()` method.

```python
# Use `.split()` to convert `ip_addresses` from a string to a list
ip_addresses = ip_addresses.split()
```

![Task 4 - Convert string into a list](./images/task4-split-string.png)

**Code Explanation:**
* `.split()`: By default (with no arguments passed), this method splits a string at every whitespace character (spaces, tabs, or newlines) and returns a list where each individual IP address is a separate element.
* Reassigning the result back to `ip_addresses` updates the variable from a `str` data type to a `list` data type, enabling element-level removal.

---

## Iterate Through the Remove List

A second list named `remove_list` holds all IP addresses that must lose access to the restricted subnetwork. To evaluate each revoked address systematically, I construct a `for` loop header using `element` as the loop variable.

```python
# Build iterative statement
# Name loop variable `element`
# Loop through `remove_list`
for element in remove_list:
```

![Task 5 - Iterate through the remove list](./images/task5-for-loop.png)

**Code Explanation:**
* `for`: Initiates a loop that repeats a block of code for each item in a sequence.
* `element`: The loop variable that temporarily stores the current IP address from `remove_list` during each iteration.
* `in remove_list:`: Specifies the iterable list to step through, ending with a colon (`:`) to begin the indented loop body.

---

## Remove IP Addresses That Are on the Remove List

Inside the `for` loop, I add an `if` conditional to verify whether the current `element` from `remove_list` exists in `ip_addresses`. If a match is found, I apply the `.remove()` method to delete it.

```python
  # Create conditional statement to evaluate if `element` is in `ip_addresses`
  if element in ip_addresses:

    # use the `.remove()` method to remove
    # elements from `ip_addresses`
    ip_addresses.remove(element)
```

![Task 6 - Remove unauthorized IP addresses](./images/task6-remove-ip.png)

**Code Explanation:**
* `if element in ip_addresses:`: Checks membership before attempting deletion. This prevents Python from raising a `ValueError` if an IP address in `remove_list` is not currently present in `ip_addresses`.
* `.remove(element)`: A list method that searches for and deletes the first matching occurrence of `element` from `ip_addresses`. Applying the `.remove()` method in this way is possible because there are no duplicates in the `ip_addresses` list.

---

## Update the File with the Revised List of IP Addresses

After removing all unauthorized IP addresses from the `ip_addresses` list, I convert the list back into a newline-separated string using `.join()`. Then, I open `allow_list.txt` in write mode (`"w"`) with a second `with` statement and overwrite its contents using `.write()`.

```python
# Convert `ip_addresses` back to a string so that it can be written into the text file
ip_addresses = "\n".join(ip_addresses)

# Build `with` statement to rewrite the original file
with open(import_file, "w") as file:

  # Rewrite the file, replacing its contents with `ip_addresses`
  file.write(ip_addresses)
```

![Task 7 - Rewrite the allow list file](./images/task7-update-file.png)

**Code Explanation:**
* `"\n".join(ip_addresses)`: Joins every element in the `ip_addresses` list into a single string, inserting a newline character (`\n`) between each IP address so the file maintains its original line-by-line format.
* `with open(import_file, "w") as file:`: Opens the file in write mode (`"w"`), which clears the existing contents and prepares the file to receive the updated string.
* `file.write(ip_addresses)`: Writes the sanitized `ip_addresses` string into `allow_list.txt`, finalizing the access control update.

---

## Full Algorithm

Here is the complete Python function combining all steps above:

```python
def update_file(import_file, remove_list):
  # Build `with` statement to read in the initial contents of the file
  with open(import_file, "r") as file:
    # Read in the initial contents of the file
    ip_addresses = file.read()

  # Use `.split()` to convert `ip_addresses` from a string to a list
  ip_addresses = ip_addresses.split()

  # Loop through `remove_list`
  for element in remove_list:
    # Create conditional statement to evaluate if `element` is in `ip_addresses`
    if element in ip_addresses:
      # Remove elements from `ip_addresses`
      ip_addresses.remove(element)

  # Convert `ip_addresses` back to a string
  ip_addresses = "\n".join(ip_addresses)

  # Build `with` statement to rewrite the original file
  with open(import_file, "w") as file:
    # Rewrite the file, replacing its contents with `ip_addresses`
    file.write(ip_addresses)
```

---

## Summary

I created a Python algorithm that automates the removal of unauthorized IP addresses from `allow_list.txt` to protect sensitive patient records. The workflow begins by opening the file in read mode (`"r"`) with a `with` statement and the `open()` function, extracting its contents as a string via `.read()`, and converting that string into a workable list with `.split()`. Next, a `for` loop iterates through every IP address in `remove_list`, using an `if` conditional and the `.remove()` method to strip matching entries from `ip_addresses`. Finally, the algorithm formats the cleaned list back into a line-separated string with `"\n".join()` and overwrites the original file using a second `with` statement in write mode (`"w"`) along with the `.write()` method. By automating this access control task, organizations reduce human error, maintain accurate allow lists, and consistently enforce least-privilege network access.
