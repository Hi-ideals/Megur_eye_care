import os

def update_favicon_in_file(file_path):
    print(f"Checking {file_path}...")
    with open(file_path, "r", encoding="utf-8") as f:
        content = f.read()
    
    # Check folder depth to determine the correct path
    if "departments" in file_path:
        target = '<link rel="icon" href="../images/favicon.png">'
        replacement = '<link rel="icon" href="../images/Megurelogo3.png">'
    else:
        target = '<link rel="icon" href="images/favicon.png">'
        replacement = '<link rel="icon" href="images/Megurelogo3.png">'
        
    if target in content:
        new_content = content.replace(target, replacement)
        with open(file_path, "w", encoding="utf-8") as f:
            f.write(new_content)
        print(f"Updated favicon in: {file_path}")
    else:
        # Fallback if whitespace or single/double quotes differ
        # E.g. href="images/favicon.png"
        import re
        if "departments" in file_path:
            pattern = r'<link\s+rel=["\']icon["\']\s+href=["\']\.\./images/favicon\.png["\']>'
            replacement = '<link rel="icon" href="../images/Megurelogo3.png">'
        else:
            pattern = r'<link\s+rel=["\']icon["\']\s+href=["\']images/favicon\.png["\']>'
            replacement = '<link rel="icon" href="images/Megurelogo3.png">'
            
        if re.search(pattern, content):
            new_content = re.sub(pattern, replacement, content)
            with open(file_path, "w", encoding="utf-8") as f:
                f.write(new_content)
            print(f"Updated favicon (via regex) in: {file_path}")
        else:
            print(f"No favicon link pattern found to replace in {file_path}")

# Run through all html files
for root, dirs, files in os.walk("."):
    for file in files:
        if file.endswith(".html"):
            full_path = os.path.join(root, file)
            update_favicon_in_file(full_path)
