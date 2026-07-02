import os

root_files = [
    "index.html",
    "about.html",
    "services.html",
    "doctors.html",
    "contact.html",
    "appointment.html",
    "short-term-phaco-fellowship-programmes.html",
    "long-term-fellowship-programmes.html",
    "comprehensive-ophthalmology.html",
    "short-term-phaco-fellowship.html",
    "publications.html",
    "facilities.html",
    "faq.html",
    "gallery.html"
]

dept_dir = "departments"
dept_files = [os.path.join(dept_dir, f) for f in os.listdir(dept_dir) if f.endswith(".html")]

print("Updating root files...")
for fpath in root_files:
    if os.path.exists(fpath):
        with open(fpath, "r", encoding="utf-8") as f:
            content = f.read()
        
        # Avoid double replacement
        if '<li><a href="gallery.html">Gallery</a></li>' not in content:
            new_content = content.replace('<li><a href="#">Gallery</a></li>', '<li><a href="gallery.html">Gallery</a></li>')
            if new_content != content:
                with open(fpath, "w", encoding="utf-8") as f:
                    f.write(new_content)
                print(f"Updated {fpath}")
            else:
                print(f"No match in {fpath}")
        else:
            print(f"Already updated: {fpath}")

print("Updating department files...")
for fpath in dept_files:
    if os.path.exists(fpath):
        with open(fpath, "r", encoding="utf-8") as f:
            content = f.read()
        
        if '<li><a href="../gallery.html">Gallery</a></li>' not in content:
            new_content = content.replace('<li><a href="#">Gallery</a></li>', '<li><a href="../gallery.html">Gallery</a></li>')
            if new_content != content:
                with open(fpath, "w", encoding="utf-8") as f:
                    f.write(new_content)
                print(f"Updated {fpath}")
            else:
                print(f"No match in {fpath}")
        else:
            print(f"Already updated: {fpath}")

print("Done!")
