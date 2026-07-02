import os

for root, dirs, files in os.walk("."):
    for file in files:
        if "Megurelogo3" in file:
            print(os.path.join(root, file))
