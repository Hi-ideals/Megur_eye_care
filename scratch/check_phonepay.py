import os
import urllib.request

path = "images/Phone-pay.png"
if os.path.exists(path):
    print(f"File {path} exists locally! Size: {os.path.getsize(path)} bytes")
else:
    print(f"File {path} does not exist locally. Downloading...")
    os.makedirs(os.path.dirname(path), exist_ok=True)
    url = "https://megureyecare.in/wp-content/uploads/2022/03/Phone-pay.png"
    headers = {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/58.0.3029.110 Safari/537.3'
    }
    try:
        req = urllib.request.Request(url, headers=headers)
        with urllib.request.urlopen(req) as response:
            with open(path, "wb") as f:
                f.write(response.read())
        print("Download successful!")
    except Exception as e:
        print(f"Download failed: {e}")
