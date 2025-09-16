from textblob import TextBlob
from nltk.sentiment.vader import SentimentIntensityAnalyzer
import nltk

# Download required NLTK data
nltk.download('vader_lexicon')

def analyze_sentiment_vader(text):
    """
    Analyze sentiment using VADER sentiment analysis
    """
    analyzer = SentimentIntensityAnalyzer()
    scores = analyzer.polarity_scores(text)
    compound = scores['compound']
    
    if compound >= 0.05:
        return compound, "Positive"
    elif compound <= -0.05:
        return compound, "Negative"
    else:
        return compound, "Neutral"

def analyze_sentiment_textblob(text):
    """
    Analyze sentiment using TextBlob
    """
    analysis = TextBlob(text)
    polarity = analysis.sentiment.polarity
    
    if polarity > 0.1:
        return polarity, "Positive"
    elif polarity < -0.1:
        return polarity, "Negative"
    else:
        return polarity, "Neutral"

def add_sentiment_to_df(df, text_column='review_text', method='vader'):
    """
    Add sentiment analysis to a DataFrame
    """
    sentiments = []
    scores = []
    
    for text in df[text_column]:
        if method == 'vader':
            score, sentiment = analyze_sentiment_vader(text)
        else:
            score, sentiment = analyze_sentiment_textblob(text)
        
        scores.append(score)
        sentiments.append(sentiment)
    
    df['sentiment_score'] = scores
    df['sentiment'] = sentiments
    
    return df