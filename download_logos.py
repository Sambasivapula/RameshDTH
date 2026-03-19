import urllib.request
opener = urllib.request.build_opener()
opener.addheaders = [('User-agent', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/121.0.0.0 Safari/537.36')]
urllib.request.install_opener(opener)

try:
    urllib.request.urlretrieve("https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/Airtel_logo.svg/512px-Airtel_logo.svg.png", "public/logos/airtel-dth.png")
    urllib.request.urlretrieve("https://upload.wikimedia.org/wikipedia/commons/thumb/c/c9/Sun_Direct_Logo.png/320px-Sun_Direct_Logo.png", "public/logos/sun-direct.png")
    urllib.request.urlretrieve("https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Videocon_d2h_logo.png/320px-Videocon_d2h_logo.png", "public/logos/videocon-d2h.png")
    urllib.request.urlretrieve("https://siti.com/images/siti_logo.png", "public/logos/siti-dth.png")
    print("Success")
except Exception as e:
    print("Error:", e)
