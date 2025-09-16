import argparse
from src.scraper import search_tripadvisor, search_booking, get_tripadvisor_reviews, get_booking_reviews
from src.preprocessing import preprocess_df
from src.sentiment import analyze_dataframe

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--site", choices=["tripadvisor", "booking"], default="tripadvisor")
    parser.add_argument("--name", type=str, help="Hotel name to search")
    parser.add_argument("--url", type=str, help="Direct hotel page URL (optional)")
    parser.add_argument("--pages", type=int, default=1)
    args = parser.parse_args()

    url = args.url
    if not url:
        if args.site == "tripadvisor":
            url = search_tripadvisor(args.name)
        else:
            url = search_booking(args.name)

    print("Using URL:", url)
    if not url:
        print("No URL found. Try supplying --url")
        return

    if "tripadvisor" in url:
        df = get_tripadvisor_reviews(url, max_pages=args.pages)
    else:
        df = get_booking_reviews(url, max_pages=args.pages)

    dfp = preprocess_df(df, text_col="review_text")
    dfa = analyze_dataframe(dfp, text_col="cleaned")
    print(dfa[["cleaned", "vader_compound", "sentiment_label"]].head(20))

if __name__ == "__main__":
    main()
