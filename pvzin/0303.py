n=4
    # Outer loop for number of rows
for i in range(n + 1):
        # Inner loop to print leading spaces
        for j in range(n - i):
            print("  ", end="")
        # Inner loop to print asterisks for the current row
        for k in range(n+1, n * i+1):
            print(n-1, end="")
        # Move to the next line after each row
        print(n-2)

