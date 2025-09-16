from textblob import TextBlob
import pandas as pd

def analyze_sentiment(text):
    """
    Analyze sentiment of text using TextBlob
    Returns polarity and sentiment label
    """
    analysis = TextBlob(text)
    polarity = analysis.sentiment.polarity
    
    if polarity > 0.1:
        return polarity, "Positive"
    elif polarity < -0.1:
        return polarity, "Negative"
    else:
        return polarity, "Neutral"

def add_sentiment_analysis(df, text_column='review_text'):
    """
    Add sentiment analysis to DataFrame
    """
    sentiments = []
    polarities = []
    
    for text in df[text_column]:
        polarity, sentiment = analyze_sentiment(text)
        polarities.append(polarity)
        sentiments.append(sentiment)
    
    df['sentiment_polarity'] = polarities
    df['sentiment'] = sentiments
    
    return df

if __name__ == "__main__":
    # For testing
    sample_df = pd.DataFrame({
        'review_text': [
            "Excellent service and great location! Would definitely stay again.",
            "Poor experience. The rooms were dirty and the staff was rude.",
            "The hotel was okay, nothing special."
        ]
    })
    
    result_df = add_sentiment_analysis(sample_df)
    print(result_df[['review_text', 'sentiment', 'sentiment_polarity']])