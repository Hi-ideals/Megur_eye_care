import urllib.request
import os

os.makedirs("images/Gallery", exist_ok=True)

images = {
    "images/Gallery/Narayankhed-Branch.jpg": "https://megureyecare.in/wp-content/uploads/2023/01/IMG-20230113-WA0017.jpg",
    "images/Gallery/Humnabad-Branch.jpg": "https://megureyecare.in/wp-content/uploads/2023/10/Humanabada-630x408.jpg"
}

headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/58.0.3029.110 Safari/537.3'
}

for local_path, url in images.items():
    print(f"Downloading {url} to {local_path}...")
    try:
        req = urllib.request.Request(url, headers=headers)
        with urllib.request.urlopen(req) as response:
            with open(local_path, "wb") as f:
                f.write(response.read())
        print("Success!")
    except Exception as e:
        print(f"Failed: {e}")
