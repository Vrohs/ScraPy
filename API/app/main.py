# from fastapi import FastAPI, Query
# from fastapi.responses import JSONResponse, StreamingResponse
# import requests
# from bs4 import BeautifulSoup
# import sqlite3
# import pandas as pd
# from io import StringIO
# import threading
# import time
# import os

# app = FastAPI()

# def init_db():
#     conn = sqlite3.connect('scraped_data.db')
#     cursor = conn.cursor()
#     cursor.execute('''
#         CREATE TABLE IF NOT EXISTS data (
#             id INTEGER PRIMARY KEY,
#             title TEXT,
#             content TEXT
#         )
#     ''')
#     conn.commit()
#     conn.close()


# init_db()

# def scrape_and_store():
#     try:
#         url = "https://weberdominik.com/blog/rules-user-interfaces/"
#         response = requests.get(url)
#         response.raise_for_status()

#         soup = BeautifulSoup(response.text, 'html.parser')
#         titles = soup.find_all('h2', class_='mp-h2')
#         contents = soup.find_all('div', class_='mp-contains-float')

#         data = []

#         for title, content in zip(titles[:5], contents[:5]):
#             data.append({
#                 'title': title.text.strip(),
#                 'content': content.text.strip()[:200]
#             })

#         if data:
#             conn = sqlite3.connect('scraped_data.db')
#             cursor = conn.cursor()
#             cursor.executemany('INSERT INTO data (title, content) VALUES (?, ?)',
#                              [(d['title'], d['content']) for d in data])
#             conn.commit()
#             conn.close()
#             print(f"Scraped and stored {len(data)} items")

#     except Exception as e:
#         print(f"Error during scraping: {e}")

# def background_scrape():
#     while True:
#         scrape_and_store()
#         time.sleep(3600)


# threading.Thread(target=background_scrape, daemon=True).start()

# @app.get("/")
# def read_root():
#     return {"message": "Wikipedia Scraper API", "endpoints": ["/data", "/scrape"]}

# @app.get("/data")
# def get_data(format: str = Query("json", enum=["json", "csv"])):
#     try:
#         conn = sqlite3.connect('scraped_data.db')
#         df = pd.read_sql_query("SELECT * FROM data ORDER BY id DESC", conn)
#         conn.close()

#         if df.empty:
#             return JSONResponse(content={"message": "No data available"})

#         if format == "csv":
#             output = StringIO()
#             df.to_csv(output, index=False)
#             return StreamingResponse(
#                 iter([output.getvalue()]),
#                 media_type="text/csv",
#                 headers={"Content-Disposition": "attachment; filename=scraped_data.csv"}
#             )

#         return JSONResponse(content=df.to_dict(orient="records"))

#     except Exception as e:
#         return JSONResponse(content={"error": str(e)}, status_code=500)

# @app.get("/scrape")
# def manual_scrape():
#     try:
#         scrape_and_store()
#         return {"message": "Scraping completed and data stored."}
#     except Exception as e:
#         return JSONResponse(content={"error": str(e)}, status_code=500)

# @app.get("/count")
# def get_count():
#     try:
#         conn = sqlite3.connect('scraped_data.db')
#         cursor = conn.cursor()
#         cursor.execute("SELECT COUNT(*) FROM data")
#         count = cursor.fetchone()[0]
#         conn.close()
#         return {"total_records": count}
#     except Exception as e:
#         return JSONResponse(content={"error": str(e)}, status_code=500)




# URL = "https://weberdominik.com/blog/rules-user-interfaces/"

# def get_h2_headers(url):
#     try:
#         response = requests.get(url, timeout=10)
#         response.raise_for_status()
#     except requests.RequestException as e:
#         print(f"Failed to fetch page: \n {e}")
#         return []

#     soup = BeautifulSoup(response.text, "html.parser")
#     h2_tags = soup.find_all("h2")
#     print(h2_tags)
#     headers = []
#     for tag in h2_tags:
#         header_text = tag.get_text(strip=True)
#         if header_text and header_text.lower() != "contents":
#             headers.append(header_text)
#     print(headers)






import requests
import csv
from bs4 import BeautifulSoup

HN_URL = "https://news.ycombinator.com/"
CSV_FILE = "hn_top20.csv"


def fetch_top_post():
    try:
        response = requests.get(HN_URL, timeout=10)
        response.raise_for_status()
    except requests.RequestException as e:
        print(f"Network error \n {e}")
        return []

    soup = BeautifulSoup(response.text, "html.parser")
    post_links = soup.select("span.titleline > a")


    posts = []
    for link in post_links[:20]:
        title = link.text.strip()
        url = link.get("href").strip()
        print(f"{title} \n {url} \n\n")
        posts.append({"title": title, "url": url})

    return posts


def save_to_csv(posts):
    if not posts:
        print("Noting to save")
        return

    with open(CSV_FILE, "w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=["title", "url"])
        writer.writeheader()
        writer.writerows(posts)

    print(f"✅ Saved Hacker News to {CSV_FILE}")



def main():
    print("Scrapping the HN portal....")
    posts = fetch_top_post()
    print("Collected all data...")
    save_to_csv(posts)

if __name__ == "__main__":
    main()


